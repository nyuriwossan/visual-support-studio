"""Check exact Japanese subject selection and school-specific templates."""
import os
from playwright.sync_api import sync_playwright

engine = os.getenv('BROWSER', 'chromium')
with sync_playwright() as pw:
    browser = getattr(pw, engine).launch(**(
        {'executable_path': os.getenv('CHROMIUM', '/usr/bin/chromium')}
        if engine == 'chromium' else {}))
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True)
    page.set_default_timeout(5000)
    page.goto('http://localhost:3000/visual-support-studio/')

    def tap(action):
        page.locator(f'[data-act="{action}"]').first.tap()

    tap('library')
    page.select_option('#category', '教科')
    assert page.locator('.item').count() == 22
    page.fill('#query', '中学校')
    assert page.locator('.item').count() == 16
    for word, reading in [('数学', 'すうがく'), ('美術', 'びじゅつ'), ('技術', 'ぎじゅつ'),
                          ('家庭', 'かてい'), ('算数', 'さんすう'), ('図工', 'ずこう'),
                          ('技術・家庭', 'ぎじゅつかてい'), ('保健体育', 'ほけんたいいく'),
                          ('保健', 'ほけん'), ('道徳', 'どうとく'), ('総合', 'そうごう'), ('学活', 'がっかつ')]:
        for query in (word, reading):
            page.fill('#query', query)
            assert page.locator('.item button').first.inner_text().strip() == word, query
    page.fill('#query', '数学')
    page.locator('.item button').first.tap()
    assert page.locator('[data-field=text]').input_value() == '数学'
    for kind, title, count in [(0, '教科カード', 12), (1, '週間時間割', 30), (3, '宿題チェック', 5)]:
        tap('home')
        tap(f'start:{kind}')
        page.get_by_text(title + '（中学校）', exact=True).tap()
        assert page.locator('.card').count() == count
        assert '数学' in page.locator('.rail').inner_text()
        tap('preview')
        assert '1 / 1' in page.locator('dialog').inner_text()
        page.wait_for_selector('.preview canvas')
        if os.getenv('SCREEN_DIR'):
            page.wait_for_timeout(400)
            page.locator('.preview canvas').screenshot(path=os.path.join(os.environ['SCREEN_DIR'], f'subject-{kind}.png'))
        tap('close')
    print(engine, 'subject search, card creation and three templates passed')
    browser.close()
