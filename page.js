// 밝게/어둡게와 말머리 고르기. 처음은 어둡게, 고른 색은 주소(?theme=)로 다음 페이지에 넘김
const root=document.documentElement,q=new URLSearchParams(location.search);
const set=t=>{root.dataset.theme=t;const b=document.getElementById('theme');if(b)b.textContent=t=='dark'?'밝게 보기':'어둡게 보기';
  document.querySelectorAll('a[data-in]').forEach(a=>a.href=a.dataset.in+'?theme='+t)};
set(q.get('theme')=='light'?'light':'dark');
document.getElementById('theme').onclick=()=>set(root.dataset.theme=='dark'?'light':'dark');
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x==b));
  document.querySelectorAll('.list li').forEach(l=>l.hidden=b.dataset.k&&l.dataset.k!=b.dataset.k)});
