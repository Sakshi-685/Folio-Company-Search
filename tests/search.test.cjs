const assert=require('node:assert/strict');
require('../dist/data.js');
require('../dist/search.js');
const index=FolioSearch.index(companies);
const search=(...args)=>FolioSearch.search(index,...args);
assert.equal(search().length,600);
for(const row of companies){
  assert.equal(search(row.company_number)[0].row.company_number,row.company_number);
  assert.ok(search(row.name).some(x=>x.row===row && x.score===100));
  if(row.old_name) assert.ok(search(row.old_name).some(x=>x.row===row));
}
const expected='U91543WB1991PTC100411';
for(const q of ['Everline Foods Pvt Ltd','everlien foods','qulilon agro','U91543WB1991PTC10041X'])
  assert.ok(search(q).some(x=>x.row.company_number===expected),q);
assert.ok(search('Everline Foods Pvt Ltd').some(x=>x.former && x.row.company_number===expected));
assert.equal(search('Manthan Logistics Private Limited').filter(x=>x.score===100).length,5);
for(const [state,status] of [['Gujarat','Active'],['West Bengal','Strike Off']]){
  assert.equal(search('',state,status).length,companies.filter(r=>r.state===state && r.status===status).length);
}
for(const q of ['xyzxyzxyz','!!!','a'.repeat(161)]) assert.equal(search(q).length,0);
console.log('Passed all current names, former names, numbers, near-twins, typo, filter and input checks.');
