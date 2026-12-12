"""Run after python preview.py. Set BROWSER=firefox or webkit for other engines."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image
import fitz, io, os, json
from tempfile import TemporaryDirectory
engine=os.getenv('BROWSER','chromium')
base='http://localhost:3000/visual-support-studio/'
count=0
def passed(msg):
 global count
 count+=1
 print(count,msg,flush=True)

def run(b,tmp):
 errors=[];requests=[];dialogs=[]
 def new():
  p=b.new_page(viewport={'width':1440,'height':950},has_touch=True)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('dialog',lambda d:(dialogs.append(d.message),d.accept()))
  p.on('request',lambda r:requests.append(r.url) if r.url.startswith('http') else None)
  p.set_default_timeout(4500)
  p.goto(base)
  p.wait_for_selector('.hero')
  return p
 p=new()
 def wait(expr):
  for _ in range(80):
   if p.evaluate(expr):return
   p.wait_for_timeout(80)
  raise AssertionError((expr,dialogs))
 def act(a):return p.locator('[data-act="'+a+'"]').first
 def click(a):act(a).click()
 def field(a):return p.locator('[data-field="'+a+'"]').first
 def text():return field('text').input_value()
 def overflow():return p.evaluate('document.documentElement.scrollWidth-innerWidth')
 def size(w):p.set_viewport_size({'width':w,'height':820})
 def download(a,file):
  with p.expect_download(timeout=9000) as res:click(a)
  res.value.save_as(tmp/file)
 def axe():
  if os.getenv('AXE'):
   src=Path(os.getenv('AXE')).read_text()
   p.evaluate(src+'\n;void 0')
   issues=p.evaluate('async()=> (await axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}})).violations.map(v=>[v.id,v.nodes[0].target])')
   print('axe',issues)
 axe()
 for w in (320,390,768,1024,1440):
  size(w);assert overflow()==0
  act('start:0').tap();act('blank:0').tap()
  assert not overflow(),(w,overflow())
  field('text').fill('あいう')
  act('choose').tap()
  p.fill('#query','らんどせる')
  assert p.locator('.item').count()==1
  p.locator('.item button').first.tap()
  assert text()=='あいう'
  click('preview')
  p.wait_for_selector('.preview canvas')
  assert not overflow()
  click('close');click('home')
  passed(str(w)+' tap/create/search/preview')
 for i in range(4):
  click('new:'+str(i))
  assert p.locator('.rail .card').count()>=5
  click('home')
 passed('4 templates')
 click('start:0');click('blank:0')
 field('name').fill('試験教材')
 click('choose')
 p.fill('#query','とうこう')
 p.locator('.item button').first.click()
 assert text()=='登校'
 click('clone');field('text').fill('下校')
 click('earlier');assert '下校' in act('pick:0').inner_text()
 click('add');field('text').fill('休憩');click('delete');assert p.locator('.rail .card').count()==2
 click('undo');assert text()=='休憩'
 click('redo');assert p.locator('.rail .card').count()==2
 passed('create clone move add delete undo redo')
 click('many');click('all');click('tab:1')
 p.select_option('#preset','モノクロ')
 click('many');click('pick:0');assert field('mono').is_checked()
 click('pick:1');assert field('mono').is_checked()
 click('undo');field('size').fill('28');assert act('redo').is_disabled()
 passed('multi edit and redo invalidation')
 click('tab:0')
 axe()
 buf=io.BytesIO();im=Image.new('RGBA',(120,90),(255,0,0,0));im.paste((12,51,133,255),(30,20,70,65));im.save(buf,format='PNG')
 blob={'name':'青.png','mimeType':'image/png','buffer':buf.getvalue()}
 with p.expect_file_chooser() as fc:click('photo')
 fc.value.set_files([blob,blob])
 wait('document.querySelectorAll(".card").length===3')
 p.get_by_text('画像の配置・トリミング').click()
 field('zoom').fill('160')
 field('x').fill('20')
 p.get_by_text('ルビ・補足・記号').click()
 field('ruby').fill('あお')
 field('text').fill('青\n長い説明文'*45)
 click('clip')
 wait('document.querySelector("#status").textContent==="保存済み"')
 passed('transparent PNG x2, zoom, pan, ruby and multiline')
 p.reload();click('saved');p.locator('.project button').first.click();click('pick:2')
 assert text().startswith('青\n')
 p.get_by_text('画像の配置・トリミング').click()
 assert field('zoom').input_value()=='160'
 passed('reload and reopen')
 click('library');p.fill('#query','青')
 p.locator('[data-act^="drop:"]').first.click()
 click('home');click('start:0');click('blank:0');click('clips');click('reuse:0')
 assert text().startswith('青')
 click('preview');download('one','card.png')
 assert Image.open(tmp/'card.png').size==(709,709)
 click('projectJson');assert p.locator('dialog img').count()==1
 download('download','one.json')
 data=json.loads((tmp/'one.json').read_text())
 assert data['projects'][0]['cards'][0]['src'].startswith('data:image/png')
 passed('independent clip after asset deletion, single JSON and 60mm PNG')
 click('saved');p.locator('[data-act^="duplicate:"]').first.click()
 p.locator('.project button').first.click();field('text').fill('変更後')
 click('saved');p.locator('[data-act^="open:"]').nth(1).click();assert text()!='変更後'
 click('saved');click('backup');download('download','all.json')
 passed('independent project and full backup')
 p=new()
 p.set_input_files('#json',tmp/'all.json')
 p.wait_for_selector('.project')
 n=p.locator('.project').count()
 assert n==len(json.loads((tmp/'all.json').read_text())['projects'])
 p.set_input_files('#json',tmp/'one.json')
 wait('document.querySelectorAll(".project").length==='+str(n+1))
 passed('another browser context restore/merge')
 for bad in [b'{',b'{"version":42}']:
  length=len(dialogs)
  p.set_input_files('#json',{'name':'test.json','mimeType':'application/json','buffer':bad})
  p.wait_for_timeout(180)
  assert len(dialogs)>length and p.locator('.project').count()==n+1
 for bad in [b'<svg onload="alert(1)"/>',b'\x89PNG\x00']:
  length=len(dialogs)
  p.set_input_files('#photos',{**blob,'buffer':bad});p.wait_for_timeout(220)
  assert len(dialogs)>length
 passed('broken JSON/unsupported version and fake or damaged PNG')
 click('home');click('new:3')
 field('text').fill('<img src="https://invalid.example/" onerror="alert(1)">')
 assert not p.locator('img[src^="http"]').count()
 click('batch');p.fill('#lines','\n'.join(['新しい教材']*7));click('insertLines')
 click('tab:2');field('cut').check();field('pages').check()
 click('preview')
 p.wait_for_selector('.preview canvas')
 click('next');download('png','page.png');download('whole','sheet.png')
 assert Image.open(tmp/'page.png').size==(2480,3508)
 assert Image.open(tmp/'sheet.png').height==6514
 passed('batch, pagination, whole and page PNG')
 if engine=='chromium':
  p.evaluate('window.print=()=>window.done=true')
  click('print')
  wait('window.done')
  pdf=fitz.open(stream=p.pdf(prefer_css_page_size=True,print_background=True),filetype='pdf')
  print('PDF',len(pdf),pdf[0].rect)
  assert len(pdf)==2 and abs(pdf[0].rect.width*25.4/72-210)<.5
  for page in pdf:
   assert page.get_images()
  pdf[0].get_pixmap().save(str(tmp/'proof.png'))
  passed('Chromium print PDF 2 pages A4')
 click('close')
 p.evaluate('()=>{IDBObjectStore.prototype.put=()=>{throw new DOMException("full","QuotaExceededError")}}')
 click('tab:0');field('text').fill('保存試験')
 p.wait_for_selector('.problem button')
 assert text()=='保存試験'
 passed('simulated quota error retains text')
 assert not errors,errors
 assert all(r.startswith(base) and r[len(base):] in ['','studio.js','model.js','ui.js','art.js','render.js','style.css'] for r in requests),set(requests)
 passed('no script errors or unexpected HTTP requests')
with sync_playwright() as w,TemporaryDirectory() as folder:
 b=getattr(w,engine).launch(**({'executable_path':os.getenv('CHROMIUM','/usr/bin/chromium')} if engine=='chromium' else {}))
 run(b,Path(os.environ.get('RESULTS',folder)))
 b.close()
