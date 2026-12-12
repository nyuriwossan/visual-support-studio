"""Regression scenarios from self review, without any personal data."""
import os
from playwright.sync_api import sync_playwright

base='http://localhost:3000/visual-support-studio/'
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'))
    c=b.new_context()
    def new_tab():
        tab=c.new_page()
        tab.set_default_timeout(4000)
        tab.goto(base)
        tab.wait_for_selector('.hero')
        return tab
    p=new_tab()
    stale=new_tab()
    def click(k):
        p.locator('[data-act="'+k+'"]').first.click()
    def field(k):return p.locator('[data-field="'+k+'"]').first
    p.keyboard.press('Tab')
    assert p.evaluate('document.activeElement.className')=='brand'
    p.locator('[data-act="start:0"]').focus()
    p.keyboard.press('Enter')
    assert p.locator('dialog').is_visible()
    p.keyboard.press('Escape')
    assert not p.locator('dialog').is_visible()
    print('1 keyboard, escape')
    click('library')
    assert p.locator('.item img').count()==120
    assert p.evaluate('async()=>{await Promise.all([...document.images].map(i=>i.decode()));return true}')
    print('2 all builtins decoded')
    click('fav:0')
    p.select_option('#category','お気に入り')
    assert p.locator('.item').count()==1
    click('use:0')
    click('tab:1')
    p.select_option('#preset','モノクロ')
    p.wait_for_timeout(200)
    assert p.evaluate('''()=>{let a=document.querySelector('#focusCard'),d=a.getContext('2d').getImageData(0,0,a.width,a.height).data;for(let i=0;i<d.length;i+=4)if(Math.abs(d[i]-d[i+1])>1||Math.abs(d[i]-d[i+2])>1)return false;return true}''')
    print('3 favorites and grayscale pixels')
    click('tab:0');click('clip');click('home');click('new:1')
    click('clips');click('reuseStyle:0');click('tab:1')
    assert field('mono').is_checked()
    click('saveAs')
    p.fill('#newName','見本')
    p.check('#asTemplate')
    click('confirmSave')
    click('saved');p.select_option('#category','マイテンプレート')
    assert p.locator('.project').count()==1
    p.locator('.project button').first.click()
    assert 'コピー' in field('name').input_value()
    print('4 styles and template independence')
    click('tab:2')
    field('w').fill('600')
    click('preview')
    assert '用紙設定' in p.inner_text('dialog')
    click('layout')
    field('scale').check()
    click('preview')
    assert p.locator('.preview').is_visible()
    print('5 recovery from oversize')
    click('close')
    p.wait_for_selector('#status:text("保存済み")')
    stale.locator('[data-act="new:0"]').first.click()
    stale.wait_for_selector('.problem button')
    assert '別のタブ' in stale.inner_text('.problem')
    p.reload();click('saved')
    assert p.locator('.project').count()==4
    print('6 stale tab cannot overwrite')
    b.close()
