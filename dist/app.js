const byId = id => document.getElementById(id);
const records = FolioSearch.index(companies);
const pageSize = 12;
let page = 0, matches = [];
const dateFormat = new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const rupees = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
function element(tag,text,cls) {
  const el = document.createElement(tag);
  if(text!==undefined) el.textContent=text;
  if(cls) el.className=cls;
  return el;
}
function result({row,former}) {
  const details=element('details'), summary=element('summary'), identity=element('div',undefined,'identity');
  identity.append(element('strong',row.name,'name'),element('code',row.company_number));
  if(former) identity.append(element('span','Formerly '+row.old_name,'alias'));
  summary.append(identity,element('span',row.state,'location'),element('span',row.status,'badge '+row.status.toLowerCase().replaceAll(' ','-')));
  const meta=element('dl',undefined,'meta');
  const fields=[['Incorporated',dateFormat.format(new Date(row.incorporated+'T00:00:00Z'))],['Paid-up capital',rupees.format(row.paid_up_capital_inr)],['Former name',row.old_name || 'None listed']];
  for(const [label,value] of fields) {
    const group=element('div'); group.append(element('dt',label),element('dd',value)); meta.append(group);
  }
  details.append(summary,meta);
  return details;
}
function render() {
  const pages=Math.ceil(matches.length/pageSize), start=page*pageSize;
  byId('list').replaceChildren(...matches.slice(start,start+pageSize).map(result));
  byId('count').textContent=matches.length ? (start+1)+'–'+Math.min(start+pageSize,matches.length)+' of '+matches.length+' records' : '0 records';
  byId('empty').hidden=!!matches.length;
  byId('empty').textContent=byId('q').value.length>160?'This search is too long. Use up to 160 characters or paste just the company number.':'No matching companies. Try a shorter name, check the company number, or reset the filters.';
  byId('paging').hidden=pages<=1;
  byId('prev').disabled=page===0;
  byId('next').disabled=page+1>=pages;
  byId('pages').textContent='Page '+(page+1)+' of '+pages;
}
function update() {
  page=0;
  const query=byId('q').value,state=byId('state').value,status=byId('status').value;
  byId('title').textContent=(query.trim()||state||status)?'Search results':'Company directory';
  matches=FolioSearch.search(records,query,state,status);
  render();
}
for(const key of ['state','status']) {
  for(const value of [...new Set(companies.map(c=>c[key]))].sort()) byId(key).add(new Option(value,value));
  byId(key).addEventListener('change',update);
}
byId('total').textContent=records.length;
byId('q').addEventListener('input',update);
byId('reset').onclick=()=>{for(const key of ['q','state','status']) byId(key).value='';update();byId('q').focus();};
function changePage(delta) {
  page+=delta; render(); byId('title').tabIndex=-1; byId('title').focus();
}
byId('prev').onclick=()=>changePage(-1);
byId('next').onclick=()=>changePage(1);
update();
