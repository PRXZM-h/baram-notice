// 밝게/어둡게와 말머리 고르기. 처음은 어둡게, 고른 색은 주소(?theme=)로 다음 페이지에 넘김
const root=document.documentElement,q=new URLSearchParams(location.search);
// 게임 웹 칸은 촘촘하게(PixelPerUnit을 올려) 그리는 만큼 글씨가 작아지므로 주소의 z배로 키움. 없으면 그대로
const z=Math.min(5,Math.max(1,parseFloat(q.get('z'))||1));
if(z>1){document.body.style.zoom=z;root.classList.add('z');root.style.setProperty('--z',z)}
const set=t=>{root.dataset.theme=t;const b=document.getElementById('theme');if(b)b.textContent=t=='dark'?'밝게 보기':'어둡게 보기';
  document.querySelectorAll('a[data-in],a[href^="privacy-"]').forEach(a=>{if(!a.dataset.in)a.dataset.in=a.getAttribute('href');a.href=a.dataset.in+'?theme='+t+(z>1?'&z='+z:'')})};
set(q.get('theme')=='light'?'light':'dark');
document.getElementById('theme').onclick=()=>set(root.dataset.theme=='dark'?'light':'dark');
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x==b));
  document.querySelectorAll('.list li').forEach(l=>l.hidden=b.dataset.k&&l.dataset.k!=b.dataset.k)});
