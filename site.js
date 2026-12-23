// 首屏：刷子刷一次；播完或一拖，就換成同一個鏡頭的洗前、洗後兩張圖
{const pic=$('#pic'),c=$('#cmp'),x=$('#x'),v=clip('m/h');v.setAttribute('aria-hidden','true');$('#mv').append(v);load(v);const [b,a]=$$('img',c);b.src='m/d1'+SM+'.webp';a.src='m/d0'+SM+'.webp';
  // 拖到哪裡就洗到哪裡：左邊是洗後，右邊還是髒的，跟刷子的方向一樣
  const at=p=>{v.pause();c.hidden=false;c.style.setProperty('--x',p+'%');x.value=p},tick=()=>{if(!v.paused){x.value=v.currentTime/v.duration*100;requestAnimationFrame(tick)}};
  v.addEventListener('playing',tick);v.addEventListener('ended',()=>x.value=100);
  if(RM)Promise.all([a.decode(),b.decode()]).then(()=>at(55),()=>{});else play(v);
  x.addEventListener('input',()=>at(+x.value));$('#re').addEventListener('click',()=>{c.hidden=true;v.currentTime=0;play(v)});
  let on=false;const mv=e=>{const r=pic.getBoundingClientRect();at(clamp((e.clientX-r.left)/r.width)*100)};pic.addEventListener('pointerdown',e=>{on=true;pic.setPointerCapture(e.pointerId);mv(e)});pic.addEventListener('pointermove',e=>on&&mv(e));['pointerup','pointercancel'].forEach(k=>pic.addEventListener(k,()=>on=false))}
// 送洗單
const W=[["帆布・網布・合成皮", 250], ["麂皮", 300], ["真皮・精品・聯名", 350]],AD=[["防潑水鍍膜", 200], ["中底補色", 500], ["麂皮染色", 700], ["鞋底貼膜", 1100], ["包包清潔保養", 500]],Q=[0,0,0],box=$$('.ad input');
const write=slip(()=>{const L=[];let s=0;W.forEach(([n,p],i)=>{if(Q[i]){L.push([n+' × '+Q[i],p*Q[i]]);s+=p*Q[i]}});box.forEach((b,i)=>{if(b.checked){L.push(AD[i]);s+=AD[i][1]}});const n=Q[0]+Q[1]+Q[2];
  $('#ls').innerHTML=L.length?L.map(([a,b])=>`<p><span>${a}</span><span>${b}</span></p>`).join(''):'<p>按＋加一雙鞋</p>';$('#sum').textContent=s.toLocaleString();$('#free').textContent=n>=3?'滿 3 雙，台中免費到府收送':n?`再 ${3-n} 雙，台中免費到府收送`:'';
  return '您好，想問洗鞋。\n'+(L.length?L.map(([a,b])=>a+'，'+b+' 元起').join('\n')+'\n合計約 '+s.toLocaleString()+' 元起。'+(n>=3?'想約到府收送。':''):'（還沒選）')+'\n會附上鞋子的照片，麻煩幫我報價，謝謝！'});
$$('[data-w]').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.w;Q[i]=clamp(Q[i]+ +b.dataset.d,0,20);$('#q'+i).textContent=Q[i];write()}));box.forEach(b=>b.addEventListener('change',write));
