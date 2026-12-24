const $ = s => document.querySelector(s)
const range = $('input'), play = $('#play'), speed = $('#speed')
const source = frame => 1 + Math.floor((frame - 1) * 60 / 24)
const pad = (n,len=2) => String(n).padStart(len,'0')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let playing = !motion.matches, position = 2, rate = .25, last = 0, render = () => {}
function update() {
  const n = Math.floor(position) + 1
  range.value = n
  range.style.setProperty('--x',(n-1)/47*100+'%')
  $('#out').textContent = pad(n)
  $('#src').textContent = pad(source(n),3)
  range.setAttribute('aria-valuetext','Output '+n+', source '+source(n))
  play.textContent = playing ? 'Ⅱ' : '▶'
  play.setAttribute('aria-label',playing ? 'Pause' : 'Play')
  document.querySelectorAll('.strip button').forEach((btn,i)=>btn.classList.toggle('active',n===i+1))
  render((source(n)-1)/120)
}
function tick(now) {
  if (!playing) return
  const prev = Math.floor(position)
  if(last) position = (position + Math.min(250,now-last)*.024*rate)%48
  last = now
  if(Math.floor(position)!==prev) update()
  requestAnimationFrame(tick)
}
function seek(n) {
  playing = false
  position = n-1
  update()
}
play.onclick = () => {
  playing = !playing
  last = 0
  update()
  if(playing) requestAnimationFrame(tick)
}
speed.onclick = () => {
  rate = rate===1 ? .25 : rate*2
  speed.textContent = rate+'×'
}
range.oninput = () => seek(+range.value)
motion.onchange = () => {if(motion.matches) seek(+range.value)}
for(let n=1;n<=5;n++){
  const b = document.createElement('button')
  b.innerHTML = '<small>OUT '+pad(n)+'</small>'+pad(source(n),3)
  b.onclick = () => { seek(n); window.scrollTo(0,0) }
  $('.strip').append(b)
}
update()
requestAnimationFrame(tick)
import('./terrain.js').then(({terrain})=>{
  render = terrain($('canvas'))
  window.addEventListener('resize',update)
  update()
}).catch(()=>{$('#mode').textContent='FRAME MAP · 2D'})
