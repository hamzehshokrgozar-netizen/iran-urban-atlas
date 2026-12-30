const search = document.getElementById("citySearch");
const cards = [...document.querySelectorAll(".city-card")];
const empty = document.getElementById("emptyState");
const cities = [
 {id:"tehran",name:"تهران",meta:"استان تهران · کلان‌شهر",coords:[35.6892,51.3890]},
 {id:"isfahan",name:"اصفهان",meta:"استان اصفهان · کلان‌شهر",coords:[32.6546,51.6680]},
 {id:"shiraz",name:"شیراز",meta:"استان فارس · مرکز استان",coords:[29.5918,52.5837]},
 {id:"tabriz",name:"تبریز",meta:"استان آذربایجان شرقی · مرکز استان",coords:[38.0962,46.2738]},
 {id:"mashhad",name:"مشهد",meta:"استان خراسان رضوی · کلان‌شهر",coords:[36.2972,59.6067]},
 {id:"ahvaz",name:"اهواز",meta:"استان خوزستان · مرکز استان",coords:[31.3183,48.6706]}
];
function showCity(city){
 document.getElementById("modalCityName").textContent=city.name;
 document.getElementById("modalCityMeta").textContent=city.meta;
 document.getElementById("cityModal").hidden=false;
}
function filterCities(){
 const q=search.value.trim().toLocaleLowerCase("fa");let shown=0;
 cards.forEach(card=>{const match=card.dataset.city.toLocaleLowerCase("fa").includes(q);card.hidden=!match;if(match)shown++;});
 empty.hidden=shown!==0;
}
search.addEventListener("input",filterCities);
cards.forEach(card=>card.addEventListener("click",event=>{
 event.preventDefault();const city=cities.find(item=>card.dataset.city.includes(item.id)||card.dataset.city.includes(item.name));
 if(city)showCity(city);
}));
const modal=document.getElementById("cityModal");
document.getElementById("modalClose").addEventListener("click",()=>modal.hidden=true);
modal.addEventListener("click",event=>{if(event.target===modal)modal.hidden=true;});
document.addEventListener("keydown",event=>{if(event.key==="Escape")modal.hidden=true;});
const menu=document.getElementById("menu"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
if(window.L){
 const map=L.map("urbanMap",{scrollWheelZoom:false}).setView([32.4,53.7],5);
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'}).addTo(map);
 const markers=[];
 cities.forEach(city=>{
  const marker=L.circleMarker(city.coords,{radius:8,color:"#f5f0e5",weight:2,fillColor:"#a88f57",fillOpacity:1}).addTo(map);
  marker.bindPopup('<div class="map-popup"><b>'+city.name+'</b><br><small>'+city.meta+'</small><br><button type="button">نمایه مقدماتی شهر</button></div>');
  marker.on("popupopen",event=>event.popup.getElement().querySelector("button").addEventListener("click",()=>showCity(city)));
  markers.push(marker);
 });
 window.addEventListener("load",()=>setTimeout(()=>map.invalidateSize(),150));
}else{document.getElementById("urbanMap").innerHTML="برای نمایش نقشه، اتصال اینترنت لازم است.";}
