// 말머리 고르기와 글씨 배율(z)을 다음 페이지에 넘기기. 색은 어두운 판 하나
const root=document.documentElement,q=new URLSearchParams(location.search);
// 게임 웹 칸은 촘촘하게(PixelPerUnit을 올려) 그리는 만큼 글씨가 작아지므로 주소의 z배로 키움. 없으면 그대로
const z=Math.min(5,Math.max(1,parseFloat(q.get('z'))||1));
if(z>1){document.body.style.zoom=z;root.classList.add('z');root.style.setProperty('--z',z)}
document.querySelectorAll('a[data-in],a[href^="privacy-"]').forEach(a=>{if(!a.dataset.in)a.dataset.in=a.getAttribute('href');a.href=a.dataset.in+(z>1?'?z='+z:'')});
// 게임 웹 칸에는 뒤로가기가 없어, 밖으로 나가는 링크는 글자로만 둠
if(z>1)document.querySelectorAll('a[href]:not([data-in])').forEach(a=>{a.removeAttribute('href');a.removeAttribute('target')});
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x==b));
  document.querySelectorAll('.list li').forEach(l=>l.hidden=b.dataset.k&&l.dataset.k!=b.dataset.k)});
