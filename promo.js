(function(){
var pl=document.getElementById("pl");if(!pl||!window.crypto||!crypto.subtle)return;
var TX={uz:{ph:"Promo kod",ap:"Qo'llash",ok:"Promo kod qo'llandi: -{p}%",bad:"Bunday promo kod topilmadi.",exp:"Promo kodning muddati tugagan.",lim:"Bu promo kodning limiti tugagan.",clr:"Bekor qilish",nt:"Chegirma buyurtma paytida Telegram'da tasdiqlanadi."},
ru:{ph:"Промокод",ap:"Применить",ok:"Промокод применён: -{p}%",bad:"Такой промокод не найден.",exp:"Срок действия промокода истёк.",lim:"Лимит использования промокода исчерпан.",clr:"Отменить",nt:"Скидка подтверждается в Telegram при оформлении заказа."},
en:{ph:"Promo code",ap:"Apply",ok:"Promo code applied: -{p}%",bad:"Promo code not found.",exp:"This promo code has expired.",lim:"This promo code has reached its usage limit.",clr:"Remove",nt:"The discount is confirmed on Telegram when you order."}};
var PL=[],AC=null,ST="",box=null,d=new Date(),T0=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
function $(i){return document.getElementById(i)}
function L(){return TX[document.documentElement.lang]||TX.uz}
function f(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function hx(c){return crypto.subtle.digest("SHA-256",new TextEncoder().encode("mix:"+c)).then(function(b){var a=new Uint8Array(b),s="";for(var i=0;i<a.length;i++)s+=("0"+a[i].toString(16)).slice(-2);return s})}
var st=document.createElement("style");
st.textContent=".pb{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px;border-radius:16px;margin:0 0 14px}.pb input{flex:1;min-width:140px;padding:10px 12px;border-radius:10px;border:1px solid rgba(168,85,247,.4);background:rgba(255,255,255,.06);color:#fff;font:15px inherit;text-transform:uppercase}.pb span{font-size:13px;width:100%}.so{opacity:.5;text-decoration:line-through;font-weight:400;font-size:14px;margin-right:8px}";
document.head.appendChild(st);
function rows(){var rs=pl.querySelectorAll(".row .r");
 for(var i=0;i<rs.length;i++){var el=rs[i],o=el.getAttribute("data-o");
  if(!o){o=el.textContent;el.setAttribute("data-o",o)}
  if(AC){var n=+o.replace(/\D/g,""),u=o.replace(/[\d\s]/g,""),t=f(Math.round(n*(100-AC.p)/100))+" "+u;
   el.innerHTML='<span class="so">'+o+'</span>'+t;el.setAttribute("data-t",t)}
  else{el.textContent=o;el.removeAttribute("data-t")}}}
function msg(){var m=$("pm"),t=L();if(!m)return;
 if(ST=="ok"&&AC){m.style.color="#86efac";m.textContent=t.ok.replace("{p}",AC.p)+". "+t.nt}
 else if(ST=="bad"){m.style.color="#fca5a5";m.textContent=t.bad}
 else if(ST=="exp"){m.style.color="#fca5a5";m.textContent=t.exp}
 else if(ST=="lim"){m.style.color="#fca5a5";m.textContent=t.lim}
 else m.textContent=""}
function txt(){if(!box)return;var t=L();$("pc").placeholder=t.ph;$("pa").textContent=t.ap;$("px").textContent=t.clr;msg()}
function check(c){return hx(c).then(function(h){for(var i=0;i<PL.length;i++)if(PL[i].h==h){var e=PL[i].e;if(e&&e<T0)return{s:"exp"};if(PL[i].n&&(PL[i].u||0)>=PL[i].n)return{s:"lim"};return{s:"ok",c:c,p:+PL[i].p}}return{s:"bad"}})}
function set(r){ST=r.s;
 if(r.s=="ok"){AC=r;window.PROMO={c:r.c,p:r.p};try{sessionStorage.setItem("pc",r.c)}catch(e){}rows();$("px").style.display=""}
 msg()}
function apply(){var c=$("pc").value.trim().toUpperCase();if(c)check(c).then(set)}
function clear(){AC=null;window.PROMO=null;ST="";try{sessionStorage.removeItem("pc")}catch(e){}rows();$("px").style.display="none";$("pc").value="";msg()}
function build(){if(pl.querySelector(".row.off"))return;
 box=document.createElement("div");box.className="pb gl";
 box.innerHTML='<input id="pc" maxlength="20" autocomplete="off"><button class="btn sm" id="pa"></button><button class="btn sm o" id="px" style="display:none"></button><span id="pm"></span>';
 pl.parentNode.insertBefore(box,pl);
 $("pa").onclick=apply;$("px").onclick=clear;
 $("pc").onkeydown=function(e){if(e.keyCode==13)apply()};
 txt();
 try{var s=sessionStorage.getItem("pc");if(s)check(s).then(set)}catch(e){}}
new MutationObserver(rows).observe(pl,{childList:true});
new MutationObserver(txt).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
fetch("holat.json?t="+Date.now()).then(function(r){return r.json()}).then(function(j){PL=j.promo||[];build()}).catch(function(){});
})();
