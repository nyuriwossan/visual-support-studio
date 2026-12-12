"""Generate browser PDFs and measure the page boxes and 100mm scale."""
import fitz, os
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM", "/usr/bin/chromium"))
    page = browser.new_page()
    page.set_default_timeout(5000)
    page.goto('http://localhost:3000/visual-support-studio/')
    def click(name):
        page.locator('[data-act="'+name+'"]').first.click()
    def field(name):
        return page.locator('[data-field="'+name+'"]').first
    click('new:3')
    click('tab:2')
    page.evaluate('()=>{window.print=()=>{document.body.dataset.printed="true"}}')
    def pdf(name):
        page.evaluate('delete document.body.dataset.printed')
        click(name)
        page.wait_for_selector('body[data-printed=true]')
        return fitz.open(stream=page.pdf(prefer_css_page_size=True),filetype='pdf')
    for name,w,h in [('A4',210,297),('A3',297,420),('A5',148,210),('B4（JIS）',257,364),('B5（JIS）',182,257),('自由',134,189)]:
        field('paper').select_option(name)
        if name=='自由':
            field('pw').fill(str(w))
            field('ph').fill(str(h))
        for landscape in [False,True]:
            field('wide').set_checked(landscape)
            click('preview')
            doc=pdf('print')
            x,y=(h,w) if landscape else (w,h)
            for sheet in doc:
                assert abs(sheet.rect.width*25.4/72-x)<0.6
                assert abs(sheet.rect.height*25.4/72-y)<0.6
                assert sheet.get_images()
            print(name,x,y,len(doc),'OK',flush=True)
            click('close')
    click('preview')
    doc=pdf('test')
    assert len(doc)==1
    pixels=doc[0].get_pixmap(matrix=fitz.Matrix(3,3),colorspace=fitz.csGRAY)
    lengths=[]
    for row in range(498,525):
        line=pixels.samples_mv[row*pixels.width:(row+1)*pixels.width]
        dark=[x for x,c in enumerate(line) if c<150]
        if dark: lengths.append((max(dark)-min(dark))*25.4/216)
    print('Scale',max(lengths))
    assert abs(max(lengths)-100)<0.6
    browser.close()
