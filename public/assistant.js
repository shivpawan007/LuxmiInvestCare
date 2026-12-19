(function(){
var c=window.SITE_ASSISTANT||{};if(!c.phone)return;
var wa="https://wa.me/"+c.phone+"?text=";
var step=0,lead={name:"",mobile:"",need:""},greeted=false;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
var waBtn=document.createElement("a");waBtn.className="sa-wa";waBtn.target="_blank";waBtn.rel="noopener";
waBtn.href=wa+encodeURIComponent(c.waMessage||"Hello, I would like an enquiry.");waBtn.textContent="WhatsApp us";
document.body.appendChild(waBtn);
var btn=document.createElement("button");btn.className="sa-btn";btn.type="button";btn.textContent="Ask assistant";
btn.setAttribute("aria-label","Open automated assistant");document.body.appendChild(btn);
var panel=document.createElement("section");panel.className="sa-panel";panel.setAttribute("aria-label","Automated assistant");
panel.innerHTML="<div class=sa-head><div><b>"+esc(c.name||"Assistant")+"</b><small>Automated assistant - not a human. For personal help, contact us directly.</small></div><button class=sa-close type=button aria-label=Close>&times;</button></div><div class=sa-msgs></div><div class=sa-chips></div><form class=sa-form><input autocomplete=off placeholder=\"Type your question\" aria-label=\"Type your question\"><button type=submit>Send</button></form>";
document.body.appendChild(panel);
var msgs=panel.querySelector(".sa-msgs"),chips=panel.querySelector(".sa-chips"),form=panel.querySelector(".sa-form"),input=panel.querySelector("input");
function add(text,who,linkLabel,linkHref){var d=document.createElement("div");d.className="sa-msg "+(who==="user"?"sa-user":"sa-bot");d.innerHTML=esc(text);if(linkLabel&&linkHref){var a=document.createElement("a");a.className="sa-wa-link";a.target="_blank";a.rel="noopener";a.href=linkHref;a.textContent=linkLabel;d.appendChild(document.createElement("br"));d.appendChild(a);}msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function humanLink(){return wa+encodeURIComponent(c.waMessage||"Hello, I would like an enquiry.");}
function startLead(){step=1;add("I can take your details and prepare a WhatsApp message for the office. Please do not share confidential or sensitive details here. What is your name?");}
function finishLead(){step=0;var text="Hello, I am "+lead.name+". My mobile number is "+lead.mobile+". My requirement: "+lead.need+". Please contact me. (Sent via the website assistant)";add("Thank you, "+lead.name+". Please tap the button below to send these details to us on WhatsApp. A human from the office will respond during office hours ("+(c.hours||"Open all days, 8 AM - 8 PM")+").","bot","Send on WhatsApp",wa+encodeURIComponent(text));}
function answer(q){var s=q.toLowerCase();
if(step===1){lead.name=q.trim();step=2;add("Thank you, "+lead.name+". What is your 10-digit mobile number?");return;}
if(step===2){var d=q.replace(/[^0-9]/g,"");if(d.length<10){add("Please enter a valid 10-digit mobile number so the office can contact you.");return;}lead.mobile=d.slice(-10);step=3;add("What do you need help with? Please give a brief requirement only, without confidential details.");return;}
if(step===3){lead.need=q.trim();finishLead();return;}
if(/(book|consult|callback|call back|appointment|enquir|contact me|request)/.test(s)){startLead();return;}
if(/(hour|timing|open|close|when)/.test(s)){add("Office hours: "+(c.hours||"Open all days, 8 AM - 8 PM")+".");return;}
if(/(address|location|where|reach|map)/.test(s)){add("Office address: "+(c.address||"")+".");return;}
if(/(phone|mobile|whatsapp|email|contact)/.test(s)){add("You can contact us on "+(c.displayPhone||"")+(c.email?" or "+c.email:"")+". Office hours: "+(c.hours||"")+".","bot","Chat on WhatsApp",humanLink());return;}
if(/(fee|price|cost|charge)/.test(s)){add(c.feeAnswer||"Fees depend on the requirement and are confirmed by the office after understanding it. I can take your details for a callback.");return;}
if(/(human|person|talk to|call)/.test(s)){add("Of course. You can reach a human from the office on WhatsApp or phone: "+(c.displayPhone||"")+".","bot","Chat on WhatsApp",humanLink());return;}
if(/^(hi|hello|namaste|hey)/.test(s)){add(c.greeting||"Hello. How can I help?");return;}
if(/thank/.test(s)){add("You are welcome. Is there anything else I can help with?");return;}
var topics=c.topics||[];for(var i=0;i<topics.length;i++){var keys=String(topics[i][0]).split("|");for(var j=0;j<keys.length;j++){if(keys[j]&&s.indexOf(keys[j])>-1){add(topics[i][1]);return;}}}
add("I may not have that detail. I can take your name, mobile number and requirement for a callback, or you can contact the office directly on WhatsApp.","bot","Chat on WhatsApp",humanLink());}
function send(q){if(!q.trim())return;add(q,"user");setTimeout(function(){answer(q);},250);}
var chipLabels=c.chips||["Office hours","Services","Request a callback","Contact"];
chipLabels.forEach(function(label){var b=document.createElement("button");b.type="button";b.className="sa-chip";b.textContent=label;b.onclick=function(){send(label);};chips.appendChild(b);});
btn.onclick=function(){panel.classList.toggle("sa-open");if(panel.classList.contains("sa-open")&&!greeted){greeted=true;add(c.greeting||"Hello. I am an automated assistant. How can I help?");}if(panel.classList.contains("sa-open"))input.focus();};
panel.querySelector(".sa-close").onclick=function(){panel.classList.remove("sa-open");};
form.onsubmit=function(e){e.preventDefault();var q=input.value;input.value="";send(q);};
})();
