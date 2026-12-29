# Checks that locked notes are unreadable, come back complete, and are never lost. Needs a local server on port 8124 and Playwright.
import json
from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8124/';J='agaii.journal.v1'
LS="()=>JSON.stringify(localStorage)"
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':375,'height':760});err=[]
  c.route('https://www.google.com/**',lambda r:r.fulfill(body='gone'))
  def tab():
    g=c.new_page();g.on('pageerror',lambda e:err.append(str(e)[:200]));return g
  def step(n,ok):print(('ok   ' if ok else 'FAIL ')+n);assert ok,n
  g=tab();g.goto(B+'treat.html?lang=en');g.wait_for_timeout(600)
  g.evaluate("k=>{localStorage.setItem(k,JSON.stringify([{id:2,mood:1,note:'SECRETNOTE'},{id:1,mood:0,note:'older'}]));localStorage.setItem('agaii.worryjournal.v1',JSON.stringify({items:[{id:5,text:'SECRETWORRY'}]}))}",J)
  g.evaluate("agaiiSeal.setup()");g.fill('.seal51 input >> nth=0','short');g.fill('.seal51 input >> nth=1','short');g.click('.seal51 .go');step('short password refused',not g.evaluate('agaiiSeal.on()'))
  for n in (0,1):g.fill('.seal51 input >> nth=%d'%n,'گوڵی سوور 7')
  g.click('.seal51 .go');g.wait_for_function('agaiiSeal.on()&&agaiiSeal.isOpen()',timeout=20000);step('notes still readable while unlocked','SECRETNOTE' in g.evaluate(LS))
  g.wait_for_selector('#vltSeal');g.click('.vlt-close');g.click('.exit53');g.wait_for_url('https://www.google.com/**');step('quick exit leaves',True)
  g.goto(B+'treat.html?lang=en');g.wait_for_timeout(600);x=g.evaluate(LS);step('locked after quick exit','SECRET' not in x and 'boxes' in x and J not in json.loads(x))
  g.evaluate("k=>localStorage.setItem(k,JSON.stringify([{id:3,mood:2,note:'written while locked'}]))",J)
  g.goto(B+'daily.html?lang=en');g.wait_for_selector('#agaiiSealGate[open]',timeout=9000);step('private page asks for the password',True)
  g.keyboard.press('Escape');step('escape does not open it',g.locator('#agaiiSealGate[open]').count()==1)
  g.fill('.seal51 input','wrong password');g.click('.seal51 .go');g.wait_for_function("document.querySelector('.seal51 .msg').textContent.includes('right')",timeout=20000);step('wrong password refused','SECRET' not in g.evaluate(LS))
  g.fill('.seal51 input','گوڵی سوور 7');g.click('.seal51 .go');g.wait_for_function("localStorage.getItem('%s')"%J,timeout=20000);g.wait_for_timeout(900)
  j=json.loads(g.evaluate("k=>localStorage.getItem(k)",J));step('all notes back, newest first',[x['id'] for x in j]==[3,2,1]);step('worries back','SECRETWORRY' in g.evaluate(LS))
  h=tab();h.goto(B+'daily.html?lang=en');h.wait_for_timeout(1500);step('second tab stays open',h.locator('#agaiiSealGate[open]').count()==0 and 'SECRETNOTE' in h.evaluate(LS))
  h.evaluate("agaiiSeal.lock()");h.wait_for_selector('#agaiiSealGate[open]',timeout=9000);g.wait_for_selector('#agaiiSealGate[open]',timeout=9000);step('lock now locks both tabs','SECRET' not in g.evaluate(LS))
  h.close();g.fill('.seal51 input','گوڵی سوور 7');g.click('.seal51 .go');g.wait_for_function("localStorage.getItem('%s')"%J,timeout=20000);g.wait_for_timeout(700)
  g.close();n=tab();n.goto(B+'daily.html?lang=en');n.wait_for_selector('#agaiiSealGate[open]',timeout=9000);step('closing the app locks at next opening','SECRET' not in n.evaluate(LS))
  n.fill('.seal51 input','گوڵی سوور 7');n.click('.seal51 .go');n.wait_for_function("localStorage.getItem('%s')"%J,timeout=20000);n.wait_for_timeout(900);step('nothing lost',len(json.loads(n.evaluate("k=>localStorage.getItem(k)",J)))==3)
  print('errors',set(err));assert not err
