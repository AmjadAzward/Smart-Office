const systems = [
  ['Air conditioning','MUD',['Manual switch','Switch 2','Switch 1'],'A','M AND U AND D',7,(m,u,d)=>m&&u&&d,'#295aff','M12 2v20M3 7l18 10M3 17L21 7M9 4l3 3 3-3M9 20l3-3 3 3'],
  ['Security alarm','LFC',['Lock','Fire detector','CCTV'],'A','NOT L OR F OR NOT C',5,(l,f,c)=>!l||f||!c,'#db465f','M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM12 8v5m0 3v.2'],
  ['Garden sprinkler','ETW',['Emergency switch','Night','Fair weather'],'S','E OR T OR NOT W',1,(e,t,w)=>e||t||!w,'#009e86','M12 2Q4 12 4 15a8 8 0 0 0 16 0Q20 12 12 2ZM8 15q0 3 3 4'],
  ['Street lights','GTP',['Gate open','Scheduled time','Pedestrian present'],'B','T AND (G OR P)',3,(g,t,p)=>t&&(g||p),'#c17b04','M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4zM10 21h4'],
  ['Parking gate','APTM',['Space available','Permit','Time window','Manual switch'],'G','T AND (M OR (A AND P))',12,(a,p,t,m)=>t&&(m||(a&&p)),'#8150dd','M3 21V10h4v11zM7 10l13-7 2 4-15 8M11 8l2 4m2-6 2 4M2 21h20']
]
const get = id => document.getElementById(id)
let selected = 0
const states = systems.map(s=>s[5])
const bits = (n,s)=>Array.from(n.toString(2).padStart(s[1].length,'0'),Number)
const output = (n,s)=>Number(s[6](...bits(n,s)))
const badge = value=>`<b class="${value?'on':''}">${value?'ON':'OFF'}</b>`
systems.forEach(([name,,,,,,,color,path],i)=>{
  const button = document.createElement('button')
  button.innerHTML = `<svg viewBox="0 0 24 24" style="color:${color}" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg><span></span><strong>${name}</strong>`
  button.onclick = ()=>{selected=i; render()}
  get('cards').append(button)
})
function update(){
  systems.forEach((s,i)=>{
    const card = get('cards').children[i]
    card.setAttribute('aria-pressed',String(i===selected))
    card.querySelector('span').innerHTML=badge(output(states[i],s))
  })
  const s=systems[selected], n=states[selected]
  get('result').innerHTML=`<div>Output ${s[3]}<code>${s[4]}</code></div>${badge(output(n,s))}`
  get('table').innerHTML='<table><thead><tr>'+[...s[1],s[3]+' OUT'].map(x=>`<th>${x}</th>`).join('')+'</tr></thead><tbody>'+
    Array.from({length:2**s[1].length},(_,i)=>`<tr class="${i===n?'active':''}">${[...bits(i,s),output(i,s)].map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')+'</tbody></table>'
}
function render(){
  const [name,keys,labels]=systems[selected]
  get('title').textContent=name
  get('source').href='assets/'+(9+selected)+'.png'
  get('inputs').innerHTML=labels.map((label,i)=>`<label><code>${keys[i]}</code>${label}<input type="checkbox" role="switch" ${bits(states[selected],systems[selected])[i]?'checked':''}></label>`).join('')
  get('inputs').querySelectorAll('input').forEach((input,i)=>{
    input.onchange=()=>{states[selected]^=1<<(keys.length-i-1);update()}
  })
  update()
}
get('reset').onclick=()=>{systems.forEach((s,i)=>states[i]=s[5]);selected=0;render()}
render()
const circuits = ["https://www.tinkercad.com/things/2tvueQ5r5Wa-smooth-migelo?sharecode=UI4DiRmRrc8G2J4mHyJaddwimDS0sUn1eZaElHtX9BA", "https://www.tinkercad.com/things/3VI9A0Zt2Ia-funky-lappi?sharecode=tzxwH-TtvvTCtBBfdwXlCmIWfXNWQRhdr6IoL59mM5g", "https://www.tinkercad.com/things/iNrtUfUVUp2-mighty-fyyran?sharecode=PmxV1kbJX4TzhE7OdqnVaC_UWwLAEfoUWB2tkAOlVrE", "https://www.tinkercad.com/things/8hlst4iwupZ-shiny-jofo-kieran?sharecode=oEmCAY3-Im-_fewQ7fE3TIruOmxqOuXMqh6C9kZF0oE", "https://www.tinkercad.com/things/ddIdaq0jLHT-frantic-elzing-jaiks?sharecode=lqIKH0ry9ADZOUoip_hfNqOGrFQLGW53ThFSc_BZs8Y"]
circuits.forEach((url,i)=>{const link=document.createElement("a");link.href=url;link.textContent="Circuit "+(i+1)+" ↗";get("links").append(link)})
