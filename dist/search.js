(function () {
  const normalize = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'')
    .replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim()
    .replace(/\bpvt\b/g,'private').replace(/\bltd\b/g,'limited');
  function index(rows) {
    return rows.map(row => ({row, number:row.company_number.toLowerCase(),
      current:normalize(row.name), old:normalize(row.old_name)}));
  }
  // Optimal string alignment distance handles adjacent transpositions.
  function distance(a,b) {
    let prev = Array.from({length:b.length+1},(_,i)=>i), older;
    for(let i=1;i<=a.length;i++) {
      const next=[i];
      for(let j=1;j<=b.length;j++) {
        next[j]=Math.min(prev[j]+1,next[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));
        if(i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1])
          next[j]=Math.min(next[j],older[j-2]+1);
      }
      older=prev; prev=next;
    }
    return prev[b.length];
  }
  function scoreName(q,name) {
    if(!name) return 0;
    if(q===name) return 100;
    if(name.startsWith(q)) return 90;
    if(name.includes(' '+q)) return 87;
    const tokens=name.split(' ');
    let score=80;
    for(const word of q.split(' ')) {
      if(tokens.includes(word)) continue;
      if(word.length>=3 && tokens.some(t=>t.startsWith(word))) {score-=1;continue;}
      const limit=word.length>=8?2:Number(word.length>=3);
      if(!limit || !tokens.some(t=>Math.abs(t.length-word.length)<=limit && distance(word,t)<=limit)) return 0;
      score-=5;
    }
    return Math.max(1,score);
  }
  function search(records,raw='',state='',status='') {
    if(raw.length>160) return [];
    const q=normalize(raw), id=q.replaceAll(' ','');
    if(!q && raw.trim()) return [];
    const results=[];
    for(const {row,number,current,old} of records) {
      if((state && state!==row.state)||(status && status!==row.status)) continue;
      let score=1, former=false;
      if(q) {
        score=scoreName(q,current);
        const alias=scoreName(q,old)-2;
        if(alias>score){score=alias; former=true;}
        if(number===id) score=120;
        else if(id.length>=3 && number.includes(id)) score=Math.max(score,92);
        else if(/\d/.test(id) && Math.abs(id.length-number.length)<=1 && distance(id,number)<=1) score=Math.max(score,89);
      }
      if(score>0) results.push({row,score,former});
    }
    return results.sort((a,b)=>b.score-a.score || a.row.name.localeCompare(b.row.name) || a.row.company_number.localeCompare(b.row.company_number));
  }
  globalThis.FolioSearch={index,search};
})();
