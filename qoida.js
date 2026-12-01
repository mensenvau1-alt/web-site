(function(){
var TG="https://t.me/abdulvadud_1";
var Q={
uz:{h:"To'lov qoidalari",pk:"Tanlangan paket",ag:"Roziman",cn:"Bekor qilish",
r:["Narxlar o'zgarishi mumkin, buyurtma oldidan Telegram'da aniqlanadi.","To'lov usuli va rekvizitlar Telegram'da yuboriladi. Rekvizitlarni faqat @abdulvadud_1 hisobidan oling.","To'lovdan oldin ID ni ikki marta tekshiring. Xato ID yuborilsa, nima qilinishi buyurtma paytida kelishiladi.","Yetkazish: to'lov tasdiqlangandan keyin 3 soat ichida. Ish vaqti: dushanba-shanba, 10:00-01:00, yakshanba dam olish kuni.","Parol va tasdiqlash kodi so'ralmaydi. Bunday so'rov kelsa, bu firibgarlik."],
m:"Salom! {s}: {p} buyurtma bermoqchiman. To'lov qoidalariga roziman. {i}: ",m0:"Salom! {s} buyurtma bermoqchiman. To'lov qoidalariga roziman. {i}: ",id:"O'yin ID",tu:"Telegram username"},
ru:{h:"Правила оплаты",pk:"Выбранный пакет",ag:"Согласен",cn:"Отмена",
r:["Цены могут меняться, перед заказом они уточняются в Telegram.","Способ оплаты и реквизиты отправляются в Telegram. Берите реквизиты только с аккаунта @abdulvadud_1.","Дважды проверьте ID перед оплатой. Что делать при неверном ID, оговаривается при оформлении заказа.","Доставка: в течение 3 часов после подтверждения оплаты. Рабочее время: пн–сб, 10:00–01:00, воскресенье — выходной.","Пароль и код подтверждения не запрашиваются. Такой запрос — признак мошенничества."],
m:"Здравствуйте! Хочу заказать {s}: {p}. С правилами оплаты согласен. {i}: ",m0:"Здравствуйте! Хочу заказать {s}. С правилами оплаты согласен. {i}: ",id:"Игровой ID",tu:"Telegram username"},
en:{h:"Payment rules",pk:"Selected package",ag:"I agree",cn:"Cancel",
r:["Prices may change and are confirmed on Telegram before you order.","The payment method and details are sent on Telegram. Take payment details only from the @abdulvadud_1 account.","Check the ID twice before paying. What happens if the ID is wrong is agreed when the order is placed.","Delivery: within 3 hours after payment is confirmed. Working hours: Mon–Sat, 10:00–01:00, Sunday off.","We never ask for a password or verification code. Such a request is a sign of fraud."],
m:"Hello! I'd like to order {s}: {p}. I agree to the payment rules. {i}: ",m0:"Hello! I'd like to order {s}. I agree to the payment rules. {i}: ",id:"Game ID",tu:"Telegram username"}};
var st=document.createElement("style");
st.textContent=".row{cursor:pointer;transition:background .2s}.row:hover{background:rgba(168,85,247,.14)}.r:after{content:'\\203A';margin-left:10px;color:#a855f7}.qo{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99;background:rgba(4,2,10,.78);display:flex;align-items:center;justify-content:center;padding:16px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.qm{max-width:460px;width:100%;max-height:90vh;overflow:auto;background:#110a22;border:1px solid #a855f7;border-radius:20px;padding:22px;box-shadow:0 0 44px rgba(168,85,247,.5);color:#f3ecff;font:15px/1.5 'Segoe UI',Roboto,Arial,sans-serif}.qm h3{font-size:20px;margin-bottom:10px}.qs{margin-bottom:10px;color:#e9d5ff}.qm ul{padding-left:18px;color:#b9a9d9;font-size:14px}.qm li{margin:6px 0}.qa{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}";
document.head.appendChild(st);
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var cur=null;
function close(){if(cur){document.body.removeChild(cur.o);document.removeEventListener("keydown",cur.k);document.body.style.overflow=cur.ov;if(cur.f&&cur.f.focus)cur.f.focus();cur=null}}
function show(svc,pkg,pr){
 close();
 var q=Q[document.documentElement.lang]||Q.uz,li="";
 for(var i=0;i<q.r.length;i++)li+="<li>"+esc(q.r[i])+"</li>";
 var o=document.createElement("div");o.className="qo";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
 o.innerHTML='<div class="qm"><h3>'+q.h+'</h3><p class="qs">'+(pkg?q.pk+": <b>"+esc(svc+" - "+pkg)+"</b> ("+esc(pr)+")":"<b>"+esc(svc)+"</b>")+"</p><ul>"+li+'</ul><div class="qa"><button class="btn q-ok">'+q.ag+'</button><button class="btn o q-no">'+q.cn+"</button></div></div>";
 var k=function(e){if(e.key=="Escape"||e.keyCode==27)close()};
 cur={o:o,k:k,ov:document.body.style.overflow,f:document.activeElement};
 document.body.appendChild(o);document.body.style.overflow="hidden";document.addEventListener("keydown",k);
 o.querySelector(".q-ok").focus();
 o.onclick=function(e){var t=e.target;
  if(t==o||String(t.className).indexOf("q-no")>-1){close()}
  else if(String(t.className).indexOf("q-ok")>-1){
   var idl=/Telegram/.test(svc)?q.tu:q.id,
   msg=(pkg?q.m.replace("{p}",pkg+" ("+pr+")"):q.m0).replace("{s}",svc).replace("{i}",idl),
   url=TG+"?text="+encodeURIComponent((window.PROMO?"Promo: "+window.PROMO.c+". ":"")+msg);
   close();var w=window.open(url,"_blank");if(!w)location.href=url}}}
document.addEventListener("click",function(e){
 var t=e.target;if(!t.closest)return;
 var r=t.closest(".row");
 if(r){var h=document.querySelector(".h1s"),pr=r.querySelector(".r");show(h?h.textContent:"",r.querySelector("b").textContent,pr.getAttribute("data-t")||pr.textContent);return}
 var b=t.closest(".cd a.btn:not(.o), a[data-i='buy']");
 if(b){e.preventDefault();var c=b.closest(".cd"),n=c?c.querySelector("h3"):document.querySelector(".h1s");show(n?n.textContent:"","","")}
});
})();
