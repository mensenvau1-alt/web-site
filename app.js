(function(){
var TG="https://t.me/abdulvadud_1",L="uz",P=(location.search.match(/[?&]s=([a-z]+)/)||[])[1]||"",X=-1;
/* Tamirdagi xizmatlar holat.json faylidan o'qiladi. Fayl yo'q bo'lsa, hammasi ochiq. */
var OFF={};try{var xr=new XMLHttpRequest();xr.open("GET","holat.json?t="+Date.now(),false);xr.send();var oj=JSON.parse(xr.responseText).off||[];for(var oi=0;oi<oj.length;oi++)OFF[oj[oi]]=1}catch(e){}
function $(i){return document.getElementById(i)}
var I="_2026-11-29_10-25-06.jpg";
var S=[
["uc","PUBG UC","PUBG Mobile","UC","60|325|660|985|1320|1800|2460|3850|8100","12000|60000|120000|183000|243000|309000|426000|597000|1168000","xizmat.html?s=uc","photo_6"+I,"object-position:50% 51%"],
["ff","Free Fire Diamonds","Free Fire","al","110|341|572|1166|2398|6160","10400|31700|51500|103300|206600|523200","xizmat.html?s=ff","photo_4"+I,"object-position:50% 50%"],
["so","Standoff 2 Gold","Standoff 2","gold","100|500|1000|2500|5000|10000","12500|62500|125000|312500|625000|1250000","xizmat.html?s=so","photo_5"+I,"object-position:50% 35%"],
["fc","FC Points","FC Points","FP","40|100|500 + 500|750|1000 + 1000|1500|2000 + 2000|3000|5000 + 5000|7500|10 000 + 10 000","12000|20000|85000|85000|165000|165000|330000|330000|800000|800000|1600000","xizmat.html?s=fc","photo_3"+I,"object-position:50% 31%"],
["tp","Telegram Premium","Telegram Premium","mo","3|6|12","187000|247000|447000","xizmat.html?s=tp","photo_2"+I,"object-position:50% 46%"],
["st","Telegram Stars","Telegram Stars","Stars","50|100|150|250|500|750|1 000|1 500|2 500|5 000|10 000","12500|25000|37500|62500|125000|187500|250000|375000|625000|1250000|2500000","xizmat.html?s=st","photo_1"+I,"object-fit:contain;background:#000"]];
for(var i=0;i<S.length;i++)if(S[i][0]==P)X=i;
if(!$("g1")&&X<0){location.replace("index.html");return}
var G=["#2e1065,#7c3aed","#1e1b4b,#38bdf8","#3b0764,#a855f7","#0c4a6e,#6d28d9","#4c1d95,#c026d3","#1e1b4b,#7c3aed"];
var T={uz:{from:"Boshlang'ich narx",view:"Narxlar",ord:"Buyurtma",cur:"so'm",mt:"Tamirlanmoqda",mn:"Bu xizmat hozir tamirlanmoqda. Vaqtincha buyurtma qabul qilinmaydi.",d:{uc:"PUBG Mobile uchun UC paketlari",ff:"Free Fire uchun almaz paketlari",so:"Standoff 2 uchun gold paketlari",fc:"FC uchun FC Points paketlari",tp:"Telegram Premium: 3, 6 va 12 oy",st:"Telegram Stars paketlari"},t:"Mix Service - narxlar"},
ru:{from:"Цена от",view:"Цены",ord:"Заказать",cur:"сум",mt:"Технические работы",mn:"Услуга сейчас на техническом обслуживании. Заказы временно не принимаются.",d:{uc:"Пакеты UC для PUBG Mobile",ff:"Пакеты алмазов для Free Fire",so:"Пакеты gold для Standoff 2",fc:"Пакеты FC Points для FC",tp:"Telegram Premium: 3, 6 и 12 месяцев",st:"Пакеты Telegram Stars"},t:"Mix Service - цены"},
en:{from:"Starting from",view:"Prices",ord:"Order",cur:"UZS",mt:"Under maintenance",mn:"This service is under maintenance. Orders are temporarily not accepted.",d:{uc:"UC packages for PUBG Mobile",ff:"Diamond packages for Free Fire",so:"Gold packages for Standoff 2",fc:"FC Points packages for FC",tp:"Telegram Premium: 3, 6 and 12 months",st:"Telegram Stars packages"},t:"Mix Service - prices"}};
var D={
n1:["Главная","Home"],n2:["Игры","Games"],n3:["Премиум-услуги","Premium services"],n4:["Контакты","Contact"],
hs:["Игровая валюта и услуги Telegram в одном месте. Заказ через Telegram.","Game currency and Telegram services in one place. Order via Telegram."],
hb:["Купить","Shop now"],
s1h:["Игры","Games"],s1s:["Выберите пакет для пополнения аккаунта.","Pick a package to top up your account."],
s2h:["Премиум-услуги","Premium services"],s2s:["Подписка и Stars для Telegram.","Subscription and Stars for Telegram."],
ph:["Цены","Prices"],pn:["Цены могут меняться, уточняйте перед заказом.","Prices may change, please confirm before ordering."],
bk:["Назад","Back"],ot:["Другие услуги","Other services"],
buy:["Заказать в Telegram","Order on Telegram"],
how_h:["Как сделать заказ","How to order"],
how1:["Напишите в Telegram <b>@abdulvadud_1</b> и укажите услугу и пакет.","Message <b>@abdulvadud_1</b> on Telegram and name the service and package."],
how2:["Отправьте нужные данные (например, игровой ID).","Send the required details (for example, your game ID)."],
how3:["Оплатите заказ — услуга будет доставлена в течение 3 часов.","Pay for the order and the service is delivered within 3 hours."],
f_h:["Почему Mix Service","Why Mix Service"],
f1t:["Быстрая доставка","Fast delivery"],f1d:["В течение 3 часов после подтверждения оплаты.","Within 3 hours after payment is confirmed."],
f2t:["Открытые цены","Clear prices"],f2d:["Все цены видны на сайте до заказа.","Every price is shown on the site before you order."],
f3t:["Без паролей","No passwords"],f3d:["Пароль и код подтверждения не запрашиваются.","We never ask for a password or verification code."],
f4t:["Поддержка","Support"],f4d:["Пн–сб, с 10:00 до 01:00.","Mon–Sat, 10:00 to 01:00."],
faq_h:["Вопросы и ответы","FAQ"],
q1:["Сколько занимает доставка?","How long does delivery take?"],
a1:["После подтверждения оплаты услуга доставляется в течение 3 часов. Заказы вне рабочего времени рассматриваются с началом рабочего времени.","After payment is confirmed, the service is delivered within 3 hours. Orders received outside working hours are processed when working hours begin."],
q2:["Когда вы отвечаете?","When do you reply?"],
a2:["Рабочее время: с понедельника по субботу, с 10:00 до 01:00. Воскресенье — выходной. На сообщения вне рабочего времени отвечаем с началом рабочего времени.","Working hours: Monday to Saturday, 10:00 to 01:00. Sunday is a day off. Messages sent outside working hours are answered when working hours begin."],
q3:["Как происходит оплата?","How does payment work?"],
a3:["Способ оплаты и реквизиты отправляются в Telegram при оформлении заказа. Берите реквизиты только с аккаунта <b>@abdulvadud_1</b> и не переводите деньги по запросам с других аккаунтов.","The payment method and details are sent on Telegram when you place the order. Take payment details only from the <b>@abdulvadud_1</b> account and do not transfer money on request from any other account."],
q4:["Где найти игровой ID?","Where do I find my game ID?"],
a4:["Обычно он показан в профиле внутри игры. После обновления игры расположение может измениться. Копируйте ID, а не вводите вручную — так меньше ошибок.","It is usually shown in the profile section inside the game. The location may change when the game updates. Copy the ID instead of typing it by hand to reduce mistakes."],
q5:["Что если я отправлю неверный ID?","What if I send the wrong ID?"],
a5:["Дважды проверьте ID перед оплатой. Что делать в случае ошибки, оговаривается при оформлении заказа.","Check the ID twice before paying. What happens in case of a mistake is agreed when the order is placed."],
q6:["Вы просите пароль или код?","Do you ask for a password or code?"],
a6:["Нет. Не отправляйте никому пароль, SMS-код и код подтверждения, включая нас. Такой запрос — признак мошенничества.","No. Never send your password, SMS code or verification code to anyone, including us. Such a request is a sign of fraud."],
tg_h:["Заказывайте в Telegram","Order on Telegram"],
tg_d:["Напишите, чтобы уточнить цену и пакет. Отвечаем в рабочее время.","Message us to confirm the price and package. We reply during working hours."],
tg_b:["Перейти в Telegram","Open Telegram"],
hrs:["Пн–сб, 10:00–01:00. Воскресенье — выходной.","Mon–Sat, 10:00–01:00. Sunday off."],
ct:["Связь","Contact"],gh:["Эффект стекла","Glass effect"],
foot:["PUBG, Free Fire, Standoff 2, FC и Telegram — товарные знаки их владельцев. Сайт не связан с ними.","PUBG, Free Fire, Standoff 2, FC and Telegram are trademarks of their respective owners. This site is not affiliated with them."]};

document.body.insertAdjacentHTML("afterbegin",'<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-uc" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/></symbol><symbol id="i-ff" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9zM2 9h20"/></symbol><symbol id="i-so" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/></symbol><symbol id="i-fc" viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/></symbol><symbol id="i-st" viewBox="0 0 24 24"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></symbol><symbol id="i-tp" viewBox="0 0 24 24"><path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/></symbol></svg>');

/* Tamirdagi elementlar bosilmasin (qoida.js ham ishlamaydi) */
document.addEventListener("click",function(e){var t=e.target;if(t.closest&&t.closest(".off")){e.preventDefault();e.stopImmediatePropagation()}},true);

var H=X>=0?"index.html":"",HM=X>=0?"index.html":"#top";
$("nav").innerHTML='<div class="w nv"><a class="lg" href="'+HM+'"><b>MIX</b> SERVICE</a><div class="lk"><a href="'+HM+'" data-i="n1">Bosh sahifa</a><a href="'+H+'#oyinlar" data-i="n2">O\'yinlar</a><a href="'+H+'#premium" data-i="n3">Premium xizmatlar</a><a href="#aloqa" data-i="n4">Aloqa</a></div><div class="ln gl" id="lang"><button class="on" data-l="uz">UZ</button><button data-l="ru">RU</button><button data-l="en">EN</button></div><a class="btn sm" href="'+TG+'">Telegram</a></div>';
$("ft").innerHTML='<footer id="aloqa"><div class="w"><div class="ft"><div><div class="lg"><b>MIX</b> SERVICE</div><p class="mu" data-i="hrs">Du-Sha, 10:00-01:00. Yakshanba dam olish kuni.</p></div><div><b data-i="ct">Aloqa</b><p><a href="'+TG+'">Telegram: @abdulvadud_1</a></p></div><div class="sd"><span data-i="gh">Shisha effekti</span><input type="range" id="g" min="0" max="100" value="50" aria-label="Glass"></div></div><p class="mu" data-i="foot">PUBG, Free Fire, Standoff 2, FC va Telegram o\'z egalarining savdo belgilari. Bu sayt ular bilan bog\'liq emas.</p><p class="mu">&copy; 2026 Mix Service</p></div></footer>';

function f(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function un(c,n){
 if(c=="al"){if(L=="ru"){var a=n%10,b=n%100;return a==1&&b!=11?"алмаз":(a>1&&a<5&&(b<10||b>20))?"алмаза":"алмазов"}return L=="en"?"diamonds":"almaz"}
 if(L=="ru")return n==3?"месяца":"месяцев";return L=="en"?"months":"oy"}
function lab(s,a){var c=s[3];return (c=="al"||c=="mo")?a+" "+un(c,+a):a+" "+c}
function im(s){return '<img src="'+s[7]+'" alt="'+s[1]+'" loading="lazy" style="'+s[8]+'" onerror="this.remove()">'}
function bg(i){return 'radial-gradient(circle at 70% 15%,rgba(255,255,255,.2),transparent 55%),linear-gradient(135deg,'+G[i]+')'}
function cards(){var t=T[L],h=["",""];
 for(var i=0;i<6;i++){var s=S[i],off=OFF[s[0]];
  h[i<4?0:1]+='<div class="cd'+(off?' ofc':'')+'"><a class="art" href="'+s[6]+'" style="background:'+bg(i)+'"><svg><use href="#i-'+s[0]+'"/></svg>'+im(s)+(off?'<span class="mt"></span>':'')+'</a><div class="cb"><h3>'+s[1]+'</h3><p>'+t.d[s[0]]+'</p><div class="pf">'+t.from+'</div><div class="pr">'+f(s[5].split("|")[0])+" "+t.cur+'</div><a class="btn sm o" href="'+s[6]+'">'+t.view+'</a> '+(off?'<span class="btn sm off">'+t.ord+'</span>':'<a class="btn sm" href="'+TG+'">'+t.ord+'</a>')+'</div></div>'}
 $("g1").innerHTML=h[0];$("g2").innerHTML=h[1]}
function svc(){var s=S[X],o="",off=OFF[s[0]];
 for(var i=0;i<S.length;i++)if(i!=X)o+='<a class="ch gl" href="'+S[i][6]+'">'+S[i][1]+'</a>';
 $("m").innerHTML='<div class="w"><a class="bk" href="index.html" data-i="bk">Orqaga</a><div class="sh gl"><div class="art pic" style="background:'+bg(X)+'"><svg><use href="#i-'+s[0]+'"/></svg>'+im(s)+(off?'<span class="mt"></span>':'')+'</div><div><h1 class="h1s">'+s[1]+'</h1><p id="sd"></p></div></div>'+(off?'<p class="mn" id="mn"></p>':'')+'<h2 data-i="ph" style="margin:22px 0 12px">Narxlar</h2><div class="list gl" id="pl"></div><p class="sub" style="margin:12px 0 16px" data-i="pn">Narxlar o\'zgarishi mumkin, buyurtma oldidan aniqlang.</p>'+(off?'<span class="btn off" data-i="buy">Telegram\'da buyurtma berish</span>':'<a class="btn" href="'+TG+'" data-i="buy">Telegram\'da buyurtma berish</a>')+'<h2 data-i="ot" style="margin:40px 0 12px">Boshqa xizmatlar</h2><div class="chs" style="justify-content:flex-start;margin:0 0 40px">'+o+'</div></div>'}
function list(){var s=S[X],a=s[4].split("|"),p=s[5].split("|"),h="";
 for(var i=0;i<a.length;i++)h+='<div class="row'+(OFF[s[0]]?' off':'')+'"><div><b>'+lab(s,a[i])+'</b><small>'+s[2]+'</small></div><div class="r">'+f(p[i])+" "+T[L].cur+'</div></div>';
 $("pl").innerHTML=h}
if(X>=0)svc();
var els=document.querySelectorAll("[data-i]");
for(var k=0;k<els.length;k++)els[k].setAttribute("data-uz",els[k].innerHTML);
function setLang(l){L=l;
 for(var k=0;k<els.length;k++){var key=els[k].getAttribute("data-i");els[k].innerHTML=l=="uz"?els[k].getAttribute("data-uz"):D[key][l=="ru"?0:1]}
 document.documentElement.lang=l;
 document.title=X>=0?S[X][1]+" - Mix Service":T[l].t;
 var lb=document.querySelectorAll("#lang button");
 for(var j=0;j<lb.length;j++)lb[j].className=lb[j].getAttribute("data-l")==l?"on":"";
 if($("g1"))cards();
 if(X>=0){list();$("sd").textContent=T[l].d[S[X][0]]}
 var mt=document.querySelectorAll(".mt");for(var q=0;q<mt.length;q++)mt[q].textContent=T[l].mt;
 if($("mn"))$("mn").textContent=T[l].mn;
 try{localStorage.setItem("lang",l)}catch(x){}}
var lb2=document.querySelectorAll("#lang button");
for(var m=0;m<lb2.length;m++)lb2[m].onclick=function(){setLang(this.getAttribute("data-l"))};
var s=$("g");
function gl(){var v=s.value/100,r=document.documentElement.style;r.setProperty("--blur",(6+v*30)+"px");r.setProperty("--g",(0.04+v*0.2).toFixed(2))}
s.oninput=gl;gl();
var sv="uz";try{var x=localStorage.getItem("lang");if(x=="ru"||x=="en")sv=x}catch(e){}
setLang(sv);
})();
