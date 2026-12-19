const AVIS=[
["Nicolas Rico",5,"Le patron est très accueillant, il explique bien les choses, vous montre ce qui est cassé et vous appelle avant de commander les pièces.","il y a 6 ans"],
["Lionel Clerc",5,"Le spécialiste Peugeot : dépannage chaque fois, malgré un temps exécrable. Merci et bravo pour votre engagement.","il y a 3 ans"],
["Michael Grosjean",5,"Des garagistes comme on en trouve plus beaucoup. Rapide, arrangeant, efficace et honnête.","il y a 5 ans"],
["Stéphane Meier",5,"Garage sympa, arrangeant, dépannage au top, rapide. Je ne peux que le recommander.","il y a 8 ans"],
["Daniel Spycher",5,"Service exceptionnel.","il y a 3 ans"],
["Alex Denis Heitzler",5,"Très bon garagiste et super sympa.","il y a 3 ans"],
["François Rime",5,"Très bon garagiste et très sympa.","il y a 10 ans"],
["Frédérick Jeannet",4,"Super garagiste qui aime ce qu'il fait.","il y a 7 ans"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const etoiles=n=>"★".repeat(n)+"☆".repeat(5-n);
// Menu mobile
const b=$("#burger"),ul=$("nav ul");
b&&b.addEventListener("click",()=>{const o=ul.classList.toggle("ouvert");b.setAttribute("aria-expanded",o)});
// Années d'activité (depuis 1987)
$$("[data-annees]").forEach(e=>e.textContent=new Date().getFullYear()-1987);
$$("footer .an").forEach(e=>e.textContent=new Date().getFullYear());
// Apparition au défilement
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vu");io.unobserve(e.target)}}));
$$(".apparait").forEach(e=>io.observe(e));
// Avis en rotation (accueil)
const une=$("#avis-une");
if(une){let i=0;const pts=$("#points");
 AVIS.slice(0,5).forEach((_,k)=>{const p=document.createElement("button");p.setAttribute("aria-label","Avis "+(k+1));p.onclick=()=>{i=k;show();reset()};pts.append(p)});
 const show=()=>{const[a,n,t,d]=AVIS[i];une.innerHTML=`<div class="etoiles" aria-label="${n} étoiles sur 5">${etoiles(n)}</div><blockquote>« ${t} »</blockquote><cite>${a}, ${d}</cite>`;$$("button",pts).forEach((p,k)=>p.toggleAttribute("aria-current",k===i)||(k===i&&p.setAttribute("aria-current","true")));$$("button",pts).forEach((p,k)=>k===i?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current"))};
 let t;const reset=()=>{clearInterval(t);t=setInterval(()=>{i=(i+1)%5;show()},6000)};show();reset()}
// Tous les avis
const liste=$("#liste-avis");
if(liste){liste.innerHTML=AVIS.map(([a,n,t,d])=>`<article class="carte"><div class="etoiles" aria-label="${n} étoiles">${etoiles(n)}</div><p>« ${t} »</p><small>${a} · ${d}</small></article>`).join("")}
// Filtre des services
const bt=$$(".onglets button");
bt.forEach(x=>x.addEventListener("click",()=>{bt.forEach(y=>y.setAttribute("aria-pressed",y===x));
 $$("[data-cat]").forEach(c=>c.hidden=!(x.dataset.f==="tous"||c.dataset.cat===x.dataset.f))}));
// Formulaire → mail
const f=$("#form-contact");
f&&f.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(f);
 location.href="mailto:garage.clemence@bluewin.ch?subject="+encodeURIComponent("Demande de "+d.get("nom"))+"&body="+encodeURIComponent(d.get("message")+"\n\nTéléphone : "+d.get("tel"))});
