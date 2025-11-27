const quotes=[
  'Small commits reduce big risks.',
  'Ship often, learn quickly.',
  'Readable code compounds over time.',
  'Debugging starts with clear assumptions.',
  'Automate repetitive pain points.'
];
const colors=['#ffb86b','#71d9ff','#8ef1a8','#ff7ba5','#c8b6ff'];
const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<button id="next">New Card</button>';
function pick(){const i=Math.floor(Math.random()*quotes.length);out.style.background=colors[i]+'22';out.textContent=`${quotes[i]}\n\n#${i+1}`;}
ui.onclick=e=>{if(e.target.id==='next')pick()};pick();
