const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:900}});const er=[];p.on('pageerror',e=>er.push(e.message));
const u='file://'+require('path').resolve(__dirname,'../index.html');const tx=s=>p.locator(s).innerText();const A=(n,c)=>console.log(c?'ok  ':'FAIL',n);
await p.goto(u);await p.screenshot({path:'q.png'});
const go=h=>p.evaluate(h=>location.hash=h,h).then(()=>p.waitForTimeout(80));
await go('case-1042-1');await p.screenshot({path:'c.png',fullPage:true});
A('advance blocked',await p.locator('#b-adv').isDisabled());
await p.selectOption('#ls-1','done');await p.selectOption('#ls-2','done');await p.click('#b-adv');A('isa reconciles',(await tx('main')).includes('ISA: reconciliation'));
await p.check('#ck-hist');await p.check('#ck-res');await p.click('#b-adv');A('isa closes',(await tx('main')).includes('This transfer is closed'));
await go('case-1042-2');await p.click('#lf-0');await p.fill('#d-x','late units');await p.click('#df .go');A('diff resolved',!(await p.locator('#lf-0').count()));
await go('case-1036-1');A('scam blocks',await p.locator('#b-adv').isDisabled());
await p.check('#ck-safe').catch(()=>{});await p.check('#fl-r4');await p.click('#b-sref');await p.click('#df .go');await p.click('#b-ans');A('red blocks proceed',await p.locator('button[value=yes]').isDisabled());await p.click('button[value=x]');
const s1=await tx('aside .clock:nth-child(2)');await p.click('#b-day');A('sla paused over day '+s1.replace(/\n/g,' '),(await tx('aside .clock:nth-child(2)'))===s1);
await p.click('#b-undo');await p.click('#b-undo');await p.uncheck('#fl-r4');await p.click('#b-sref');await p.click('#df .go');await p.click('#b-ans');await p.fill('#d-x','Compliance: fine');await p.click('button[value=yes]');A('scam approved, can advance',await p.locator('#b-adv').isEnabled());
await go('case-1031-1');A('checker ok for other user',await p.locator('#b-app').isEnabled());await p.selectOption('#user','Tom Ashdown');A('maker cannot approve',await p.locator('#b-app').isDisabled());await p.selectOption('#user','Marta Kowal');await p.click('#b-app');A('approved',await p.locator('#b-adv').isEnabled());
await go('queue');await p.fill('#f-q','sheikh');A('search',await p.locator('#rows tr').count()===2);await p.fill('#f-q','');
await p.click('#b-new');await p.fill('#n-i','<img src=x> Test');await p.fill('#n-p','Prov');await p.click('#df .go');A('needs wrapper',(await tx('#derr')).length>0);await p.check('#n-SIPP');await p.click('#df .go');await p.waitForTimeout(100);A('new case escaped',(await tx('h1')).includes('<img'));
await p.reload();A('persists',(await tx('h1')).includes('<img'));await p.click('#b-reset');
await go('service');await p.screenshot({path:'s.png',fullPage:true});
for(const w of [360,720])for(const h of ['queue','case-1036-1','referrals','service']){await p.setViewportSize({width:w,height:850});await go(h);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);A(w+' '+h,o<=0);if(w==360&&h=='queue')await p.screenshot({path:'m.png'});}
await p.emulateMedia({colorScheme:'dark'});await p.setViewportSize({width:1280,height:900});await go('case-1036-1');await p.screenshot({path:'d.png'});
console.log('errors',er);await p.setViewportSize({width:390,height:850});await p.reload();await go('case-1042-1');await p.screenshot({path:'m2.png'});await b.close()})().catch(e=>{console.error(e);process.exit(1)})
