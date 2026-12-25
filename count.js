{
  // Visitor counts: totals only, no names or IDs. See privacy.html. Open /?me=1 once to leave this browser out.
  let day=null,skip=!/(^|\.)cheerywhale\.com$/.test(location.hostname)||navigator.globalPrivacyControl||navigator.doNotTrack==='1',kind='again';
  const q=new URLSearchParams(location.search),now=new Date(),today=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-');
  try{
    if(q.has('me'))localStorage.setItem('cw.skip','1');
    if(localStorage.getItem('cw.skip'))skip=true;
    if(!skip){day=localStorage.getItem('cw.day');kind=!day?'new':day===today?'again':'back';localStorage.setItem('cw.day',today)}
  }catch{}
  let source='direct';
  try{const from=q.get('from'),ref=document.referrer&&new URL(document.referrer).hostname.replace(/^www\./,'');source=/^[a-z0-9-]{1,30}$/.test(from||'')?from:ref&&!ref.endsWith('cheerywhale.com')?ref:'direct'}catch{}
  const hit=k=>{if(!skip)fetch('/api/hit',{method:'POST',keepalive:true,body:JSON.stringify({app:'site',kind:k,source})}).catch(()=>{})};
  hit(kind);
  window.cwHit=hit;
  if(!skip){const b=document.createElement('script');b.defer=true;b.src='https://static.cloudflareinsights.com/beacon.min.js';b.dataset.cfBeacon='{"token":"ea8be0ca7ceb4fe19cfd8a28c552fce3"}';document.head.append(b)}
}
