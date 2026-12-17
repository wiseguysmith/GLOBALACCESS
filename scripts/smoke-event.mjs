import assert from 'node:assert/strict';
const origin=process.env.EVENT_SMOKE_ORIGIN || 'http://127.0.0.1:3000';
const event='/invitation/experiences/the-global-invitation-san-antonio-2027';
const routes=['/','/about','/ecosystem','/invitation',event,'/invitation/registration','/partnerships','/south','/digital','/capital','/contact',...['golf','summit','sponsor','vendor','general','future','speaker','media','affiliate','exhibitor'].map(k=>'/invitation/inquire/'+k),'/invitation/event-terms','/invitation/registration/pay','/invitation/registration/return','/forum'];
const pages=new Map();
for(const path of routes){const response=await fetch(origin+path);assert.equal(response.status,200,path);const html=await response.text();assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,'one h1: '+path);pages.set(path,html);console.log('PASS page: '+path);}
for(const [path,destination] of [['/invitation/membership','/capital'],['/invitation/apply','/invitation/registration']]){const response=await fetch(origin+path,{redirect:'manual'});assert.equal(response.status,301);assert.equal(response.headers.get('location'),destination);}
assert.equal((await fetch(origin+'/invitation/inquire/unknown')).status,404);
assert.equal((await fetch(origin+'/invitation/registration/staging')).status,404);
for(const path of ['/api/event/teams','/api/event/pay','/api/applications'])assert.equal((await fetch(origin+path,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,503,path);
assert.equal((await fetch(origin+'/api/event/admin',{method:'POST',body:'{}'})).status,401);
const offer=pages.get('/invitation/registration');
for(const value of ['$4,000','$5,000','$8,000','$9,000','$10,000','$499','$1,200','Friendly Sky','Overnight accommodation','Dinner'])assert.ok(offer.includes(value),value);
assert.ok(!offer.includes('Pay when sales open'));assert.ok(!offer.includes('within 48 hours'));assert.ok(!offer.includes('90% back'));
assert.ok(pages.get(event).includes('Finance Street'));assert.ok(pages.get(event).includes('To be confirmed'));assert.ok(!pages.get(event).includes('$100,000'));
assert.ok(pages.get('/').includes('GLOBAL is an international ecosystem connecting capital, markets, and technology through strategic partnerships, financial innovation, and curated experiences.'));
assert.ok(pages.get('/south').includes('established projects within the African market'));
assert.ok(pages.get('/digital').includes('Credit servicing infrastructure'));
for(const [path,html] of pages){const links=[...html.matchAll(/href="(\/[^"#?]*)/g)].map(match=>match[1]);for(const link of new Set(links)){if(link.startsWith('/_next/')||pages.has(link))continue;const response=await fetch(origin+link);assert.ok(response.status<400,'link '+path+' -> '+link);}}
console.log('PASS prices, fallback destinations, navigation links, protected legacy checkout, and deferred content');
