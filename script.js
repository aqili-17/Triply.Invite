/* ===== EDIT THIS PART ONLY ===== */
var EVENT = {
  title: "IT FAIR – Triply Project",
  group: "19",
  desc: "Come see our project, and don’t forget to vote for us!",
  date: "December 2, 2026",
  time: "",   // add a time here if you want it on the invitation, for example "6:00 PM"
  place: "Female Students’ Lobby",
  closing: "Main Theater, Building 26",
  thanks: "We’re so excited to see you there!"
};
/* =============================== */
var IMG = {Tent:"images/Tent.jpg",Chair:"images/Chair.jpg",SleepingBag:"images/SleepingBag.jpg",WaterJug:"images/WaterJug.jpg",Flashlight:"images/Flashlight.jpg",FirstAidKit:"images/FirstAidKit.jpg",ToiletryKit:"images/ToiletryKit.jpg",TravelTowel:"images/TravelTowel.jpg",ToothbrushKit:"images/ToothbrushKit.jpg"};
var ITEMS=[["Tent","Camping Tent",0],["Chair","Camping Chair",0],["SleepingBag","Sleeping Bag",0],
["WaterJug","Insulated Water Jug",1],["Flashlight","Flashlight",1],["FirstAidKit","Mini First-Aid Kit",1],
["ToiletryKit","Travel Toiletry Kit",2],["TravelTowel","Travel Towel",2],["ToothbrushKit","Toothbrush Kit",2]];
var $=function(id){return document.getElementById(id)};
var LOGO="images/logo.png";
function suitcase(k){
 var X=4,Y=34,W=782,H=424,o='';
 function rr(x,y,w,h,r,a){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" '+a+'/>'}
 function dash(a,b){return 'stroke-dasharray="'+a+' '+b+'"'}
 function strap(x){var w=W*.08,s='';
  s+=rr(x+3,Y-4,w,H+8,0,'fill="rgba(49,24,6,.43)"')+rr(x,Y-4,w,H+8,0,'fill="url(#sg'+k+')"')+rr(x+w*.25,Y-4,w*.5,H+8,0,'fill="#794C31"');
  s+='<path d="M'+(x+1)+' '+(Y-4)+'V'+(Y+H+4)+'M'+(x+w-1)+' '+(Y-4)+'V'+(Y+H+4)+'" stroke="#AE7D54" '+dash(3,3)+' fill="none"/>';
  s+=rr(x-14,Y+16,w+28,27,8,'fill="none" stroke="#341D11" stroke-width="5"')+rr(x-14,Y+14,w+28,27,8,'fill="none" stroke="#E3B77D" stroke-width="5"');
  return s}
 function sticker(x,y,w,h,ang,fill,round,label,kind){
  var cx=x+w/2,cy=y+h/2,s='<g transform="rotate('+ang+' '+cx+' '+cy+')">';
  function shp(dx,dy,pad,f){return round?'<ellipse cx="'+(cx+dx)+'" cy="'+(cy+dy)+'" rx="'+(w/2-pad)+'" ry="'+(h/2-pad)+'" fill="'+f+'"/>':rr(x+dx+pad,y+dy+pad,w-2*pad,h-2*pad,pad?12:16,'fill="'+f+'"')}
  s+=shp(2,5,0,'rgba(58,35,14,.43)')+shp(0,0,0,'#FFF7E9')+shp(0,0,4,fill);
  if(kind==0){s+='<path d="M'+cx+' '+(y+h*.2)+'L'+(cx+30)+' '+(y+h*.58)+'H'+(cx-30)+'Z" fill="#526237"/><path d="M'+cx+' '+(y+h*.36)+'L'+(cx+10)+' '+(y+h*.58)+'H'+(cx-10)+'Z" fill="#C9D5A1"/>'}
  if(kind==3){var by=y+h*.66;s+='<path d="M'+(cx-8)+' '+by+'L'+(cx+22)+' '+(y+h*.26)+'L'+(cx+52)+' '+by+'Z" fill="#738351"/><path d="M'+(cx-52)+' '+by+'L'+(cx-14)+' '+(y+h*.18)+'L'+(cx+24)+' '+by+'Z" fill="#39472D"/><path d="M'+(cx-14)+' '+(y+h*.18)+'L'+(cx-24)+' '+(y+h*.31)+'L'+(cx-17)+' '+(y+h*.28)+'L'+(cx-14)+' '+(y+h*.33)+'L'+(cx-9)+' '+(y+h*.28)+'L'+(cx-4)+' '+(y+h*.31)+'Z" fill="#FFF7E9"/><circle cx="'+(cx+37)+'" cy="'+(y+h*.2+7)+'" r="7" fill="#EAA754"/>'}
  if(kind==4){var ky=y+h*.38;s+='<circle cx="'+cx+'" cy="'+ky+'" r="24" fill="none" stroke="#39271C" stroke-width="2.2"/><path d="M'+cx+' '+(ky-20)+'L'+(cx+7)+' '+ky+'H'+(cx-7)+'Z" fill="#C9744A"/><path d="M'+cx+' '+(ky+20)+'L'+(cx+7)+' '+ky+'H'+(cx-7)+'Z" fill="#39271C"/><circle cx="'+cx+'" cy="'+ky+'" r="2.5" fill="#FFF7E9"/>'}
  var ls=label.split('|'),ty=kind==4?y+h*.69:y+h*.82;
  ls.forEach(function(l){s+='<text x="'+cx+'" y="'+ty+'" text-anchor="middle" font-size="12.5" font-weight="800" letter-spacing="1.4" fill="#39271C" font-family="Outfit,Segoe UI,sans-serif">'+l+'</text>';ty+=15});
  return s+'</g>'}
 o+='<svg viewBox="0 0 790 470" aria-hidden="true"><defs>'+
 '<radialGradient id="lg'+k+'" gradientUnits="userSpaceOnUse" cx="'+(X+W*.45)+'" cy="'+(Y+H*.24)+'" r="'+(W*.7)+'"><stop offset="0" stop-color="#B87B50"/><stop offset=".63" stop-color="#855036"/><stop offset="1" stop-color="#67402A"/></radialGradient>'+
 '<linearGradient id="sg'+k+'"><stop offset="0" stop-color="#543321"/><stop offset="1" stop-color="#593622"/></linearGradient>'+
 '<pattern id="cv'+k+'" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="#EEE3C6" stroke-width="2"/></pattern>'+
 '<pattern id="lt'+k+'" width="2.9" height="2.9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V3" stroke="rgba(57,28,11,.07)" stroke-width="1"/></pattern></defs>';
 o+=rr(292.3,8,W*.26,70,30,'fill="none" stroke="#593521" stroke-width="13"')+rr(295.3,11,W*.26-6,70,27,'fill="none" stroke="#9D6A47" stroke-width="2"');
 o+=rr(X,Y+11,W,H,30,'fill="#563522"')+rr(X,Y,W,H,30,'fill="#F5ECD6"')+rr(X,Y,W,H,30,'fill="url(#cv'+k+')"');
 o+=rr(X+10.5,Y+10.5,W-21,H-21,20,'fill="none" stroke="#BB8C60" stroke-width="5"')+rr(X+4,Y+4,W-8,H-8,27,'fill="none" stroke="#563522" stroke-width="8"');
 o+='<g class="lid">'+rr(X,Y,W,H,30,'fill="url(#lg'+k+')"')+rr(X,Y,W,H,30,'fill="url(#lt'+k+')"');
 o+=rr(X+5,Y+5,W-10,H-10,26,'fill="none" stroke="#C28E63" stroke-width="3"')+rr(X+14,Y+14,W-28,H-28,18,'fill="none" stroke="rgba(239,205,162,.55)" stroke-width="2" '+dash(7,5))+rr(X+4,Y+4,W-8,H-8,27,'fill="none" stroke="#563522" stroke-width="8"');
 o+=strap(X+W*.10)+strap(X+W*.82);
 o+=sticker(X+W*.19,Y+H*.6,130,130,-15,'#C9D5A1',true,'BASE CAMP',0)+sticker(X+W*.85-133,Y+H*.15,133,116,13,'#F0D9B5',false,'SUMMIT BOUND',3)+sticker(X+W*.78-112,Y+H*.6,112,112,-8,'#E9D8A6',true,'NORTH|BOUND',4);
 var pw=290,ph=104,px=X+W/2-pw/2,py=Y+H*.38-ph/2;
 o+='<g transform="rotate(-3 '+(px+pw/2)+' '+(py+ph/2)+')">'+rr(px+2,py+6,pw,ph,12,'fill="rgba(56,33,19,.27)"')+rr(px,py,pw,ph,12,'fill="#FFF7E9"')+rr(px+5,py+5,pw-10,ph-10,8,'fill="none" stroke="#947049" stroke-width="1.2" '+dash(4,3))+'<image href="'+LOGO+'" x="'+(px+18)+'" y="'+(py+10)+'" width="'+(pw-36)+'" height="'+(ph-20)+'" preserveAspectRatio="xMidYMid meet"/></g>';
 return o+'</g></svg>'}
$("bigcase").insertAdjacentHTML("afterbegin",suitcase("a"));$("minibag").insertAdjacentHTML("afterbegin",suitcase("b"));
document.querySelectorAll(".lg").forEach(function(i){i.src=LOGO});
function show(id){document.querySelectorAll(".stage").forEach(function(s){s.classList.toggle("on",s.id===id)});window.scrollTo(0,0)}

var sel=[],guest="";
function build(){
  sel=[];
  $("grid").innerHTML=ITEMS.map(function(it,i){return '<button class="item" data-i="'+i+'"><img src="'+IMG[it[0]]+'" alt=""><span>'+it[1]+'</span></button>'}).join("");
  document.querySelectorAll(".item").forEach(function(b){b.onclick=function(){toggle(b)}});
  $("minibag").classList.add("open");$("zip").disabled=true;refresh();
}
function refresh(){
  var n=sel.length;
  $("pcount").textContent=n?n+" of 9 packed":"Pick your items";
  $("zip").disabled=!n;
  document.querySelectorAll(".item").forEach(function(b){b.classList.toggle("packed",sel.indexOf(+b.dataset.i)>-1)});
  $("inside").innerHTML=sel.map(function(i,k){return '<img src="'+IMG[ITEMS[i][0]]+'" style="transform:rotate('+((k%2?1:-1)*(3+k%3*2))+'deg)" alt="">'}).join("");
}
function toggle(b){
  var i=+b.dataset.i,at=sel.indexOf(i);
  if(at>-1){sel.splice(at,1);refresh();return}
  var img=b.querySelector("img"),r=img.getBoundingClientRect(),t=$("minibag").getBoundingClientRect();
  var f=img.cloneNode();f.className="fly";
  f.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";
  document.body.appendChild(f);
  var dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height*.3-(r.top+r.height/2);
  sel.push(i);b.classList.add("packed");
  f.animate([{transform:"none",opacity:1},{transform:"translate("+dx*.6+"px,"+(dy-60)+"px) scale(.6) rotate(-8deg)",opacity:1,offset:.5},{transform:"translate("+dx+"px,"+dy+"px) scale(.15)",opacity:.3}],{duration:600,easing:"ease-in"}).onfinish=function(){
    f.remove();var m=$("minibag");m.classList.remove("bump");void m.offsetWidth;m.classList.add("bump");refresh()};
}
$("zip").onclick=function(){
  this.disabled=true;var m=$("minibag");m.classList.remove("open");m.classList.remove("bump");void m.offsetWidth;m.classList.add("bump");
  setTimeout(reveal,900)};
function reveal(){
  $("who").textContent=guest?"PASSENGER · "+guest.toUpperCase():"YOU’RE INVITED";
  $("title").textContent=EVENT.title;$("grp").textContent="GROUP "+EVENT.group;$("desc").textContent=EVENT.desc;
  $("thumbs").innerHTML=sel.map(function(i){return '<img src="'+IMG[ITEMS[i][0]]+'" alt="'+ITEMS[i][1]+'">'}).join("");
  $("fDate").textContent=EVENT.date;$("fTime").textContent=EVENT.time;$("fPlace").textContent=EVENT.place;$("fClosing").textContent=EVENT.closing;$("fTime").parentNode.hidden=!EVENT.time;$("fDate").parentNode.classList.toggle("wide",!EVENT.time);$("rsvp").hidden=false;$("thanks").hidden=true;
  show("invite");confetti();
}
function confetti(){
  var cols=["#FFAE61","#526237","#855235","#DCE5C7"];
  for(var i=0;i<46;i++){var e=document.createElement("i");e.className="confetti";
    e.style.left=Math.random()*100+"vw";e.style.background=cols[i%4];document.body.appendChild(e);
    var x=(Math.random()-.5)*160;
    e.animate([{transform:"translate(0,0) rotate(0)"},{transform:"translate("+x+"px,"+(innerHeight+40)+"px) rotate("+(300+Math.random()*500)+"deg)"}],{duration:1800+Math.random()*1800,easing:"cubic-bezier(.3,.6,.5,1)",delay:Math.random()*500}).onfinish=(function(n){return function(){n.remove()}})(e);
  }
}
$("openBtn").onclick=function(){
  guest=$("nameIn").value.trim();
  $("bigcase").classList.add("open");this.disabled=true;
  setTimeout(function(){build();show("pack");$("openBtn").disabled=false;$("bigcase").classList.remove("open")},900)};
$("rsvp").onclick=function(){
  this.hidden=true;
  var t=$("thanks");
  t.innerHTML='<b>'+(guest?guest+'! ':'')+EVENT.thanks+'</b><span>🧳 Pack light, bring a big smile.</span>';
  t.hidden=false;confetti();
};
$("again").onclick=function(){build();show("pack")};
