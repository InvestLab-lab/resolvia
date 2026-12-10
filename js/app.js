/* ===== DATOS (única fuente: alimentan la web y el asistente) ===== */
const SERVICES=[
 ["cal","Agentes de citas","Solicitudes, reservas y citas. Todo organizado, sin intercambios interminables.","Cita confirmada","Calendario sincronizado"],
 ["mail","Respuesta inteligente de correos","Clasifica, interpreta y responde cada correo con el contexto que necesita.","Correo clasificado","Respuesta preparada"],
 ["task","Gestión de tareas","Convierte solicitudes en tareas organizadas y mantén cada proceso en marcha.","Nueva tarea creada","Prioridad asignada"],
 ["layers","Automatización administrativa","Deja atrás copiar datos y repetir procesos. Tu gestión diaria, conectada.","Información procesada","Sin trabajo manual"],
 ["net","Integración de herramientas","Conecta tus aplicaciones para que la información fluya entre ellas.","Aplicaciones conectadas","Datos sincronizados"],
 ["bot","Agentes personalizados","Un sistema inteligente diseñado para la forma de trabajar de tu empresa.","Agente en acción","Adaptado a tu negocio"]
];
const PLANS=[
 {id:"Starter",m:129,d:"Empieza a automatizar tu negocio con las herramientas esenciales para ahorrar tiempo y mejorar tu productividad.",f:["1 automatización personalizada","Agente inteligente de gestión de citas","Respuesta automática de correos electrónicos","Configuración e integración de herramientas","Adaptación inicial a tus procesos"]},
 {id:"Business",m:300,hot:1,d:"Una solución más completa para optimizar diferentes áreas de tu negocio y automatizar tus tareas diarias.",f:["3 automatizaciones personalizadas","Agente inteligente de gestión de citas","Respuesta inteligente de correos electrónicos","Gestión y organización de tareas","Integración de diferentes herramientas","Configuración adaptada a tu empresa"]},
 {id:"Personalizado",m:0,d:"Diseñamos sistemas de automatización e IA completamente adaptados a tus objetivos, procesos y herramientas.",f:["Análisis de las necesidades de tu empresa","Automatizaciones personalizadas","Agentes de IA específicos","Integraciones avanzadas","Soluciones adaptadas a tus procesos","Ecosistema de automatización empresarial"]}
];
const ROWS=[ /* [concepto, Starter, Business, Personalizado]  true=incluido, false=no incluido */
 ["Automatizaciones personalizadas","1","3","A medida"],
 ["Agente de gestión de citas",true,true,true],
 ["Respuesta de correos","Automática","Inteligente","Avanzada"],
 ["Gestión y organización de tareas",false,true,true],
 ["Integración de herramientas","Configuración básica","Varias herramientas","Integraciones avanzadas"],
 ["Adaptación a tus procesos","Inicial","Configuración a medida","Total"],
 ["Análisis de necesidades de la empresa",false,false,true],
 ["Agentes de IA específicos",false,false,true],
 ["Ecosistema de automatización empresarial",false,false,true]
];
const STEPS=[
 ["El problema","Correos por contestar, citas por organizar y datos que copiar. El trabajo manual se acumula.","Procesos manuales"],
 ["La conexión","Tus aplicaciones dejan de trabajar por separado. La información empieza a fluir.","Conectando apps"],
 ["La inteligencia artificial","Un agente central interpreta la información y activa la automatización adecuada.","Agente IA · En funcionamiento"],
 ["El resultado","Correos gestionados, citas organizadas y tareas sincronizadas. Tu negocio, conectado.","Todo automatizado"]
];
const TOOLS=[["n8n","b00192fe-9f20-48d1-a86e-1041bae5aa1c/n8n.svg"],["Claude","314f24e4-0b64-49f0-8043-52e0a3faba9d/claude.svg"],["OpenAI","6286a5b3-cac6-4965-85c0-bab1c8c99887/openai.svg"],["Notion","0315e439-067a-4736-b517-ce66bb5527c0/notion.svg"],["Google Sheets","40fbf7a6-c2a0-4af8-ad87-b5b4014fda5d/googlesheets.svg"],["Google Workspace","4b835bd0-ca24-4bc6-bc3a-7133783aee48/google.svg"],["Make","99057ca4-5ee7-4f9b-8889-214aa2acf782/make.svg"],["Zapier","db51e2c2-1f51-4849-af6d-5c835ccf8ea8/zapier.svg"],["Airtable","b553cfef-7f7a-4eea-ba1c-36aca8a843da/airtable.svg"],["Gmail","8da9a590-fb57-4ac8-92f9-0040ed277f0a/gmail.svg"],["Slack","a01f6358-63f8-467d-8cf0-9a9f3cdc28aa/slack.svg"],["Trello","45d3d2b2-b9d2-4bf3-b66a-58799bb770b7/trello.svg"]];

/* ===== ICONOS Y ASSETS ===== */
const P={mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',cal:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',task:'<path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17M11 6h10M11 12h10M11 18h10"/>',net:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 14h.01M15 14h.01"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',flow:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4a2 2 0 0 1 2 2V14"/>',check:'<path d="m5 12 5 5 9-10"/>',up:'<path d="M7 17 17 7M8 7h9v9"/>',right:'<path d="M5 12h14M13 6l6 6-6 6"/>',send:'<path d="m22 2-11 11M22 2l-7 20-4-9-9-4z"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const $=s=>document.querySelector(s),eur=n=>n.toLocaleString("es-ES")+" €";
const hydrate=()=>{document.querySelectorAll("[data-i]:not([data-h])").forEach(e=>{e.innerHTML=ic(e.dataset.i);e.dataset.h=1});document.querySelectorAll("img[data-s]").forEach(e=>{e.src=ASSETS+e.dataset.s;e.removeAttribute("data-s")})};

/* ===== SERVICIOS, HERRAMIENTAS, PASOS ===== */
$("#sv").innerHTML=SERVICES.map(s=>`<div class="sc"><div class="pv">${ic(s[0])}${ic("right")}<div class="mc">${ic("check")}<div><b>${s[3]}</b><small>${s[4]}</small></div></div></div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join("");
const row=(a,c)=>{const h=a.map(t=>`<div class="tl"><img data-s="${t[1]}" alt="">${t[0]}</div>`).join("");return `<div class="tr ${c}">${h+h}</div>`};
$("#mq").innerHTML=row(TOOLS.slice(0,6),"")+row(TOOLS.slice(6),"rv");
let step=2;
function renderSteps(){
 $("#sl").innerHTML=STEPS.map((s,i)=>`<button class="st" data-k="${i}" aria-pressed="${i==step}"><span>0${i+1}</span><b>${s[0]}</b>${ic("up")}<i>${s[1]}</i></button>`).join("");
 document.querySelectorAll(".mg .fc").forEach(c=>c.querySelector("small").textContent=step==0?c.dataset.p:c.dataset.d);
 $("#mb").textContent=STEPS[step][2];$("#hc").textContent=STEPS[step][1];
}
$("#sl").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){step=+b.dataset.k;renderSteps()}});
renderSteps();

/* ===== PLANES (mensual/anual + tabla "qué incluye") ===== */
let annual=false,cur=0;
const price=p=>!p.m?{big:"A medida",sm:"",bill:"Presupuesto según tus necesidades"}:annual?{big:eur(Math.round(p.m*10/12)),sm:"/mes",bill:"Facturado "+eur(p.m*10)+" al año"}:{big:eur(p.m),sm:"/mes",bill:"Facturación mensual"};
$("#ss").innerHTML='<option value="">Selecciona una opción</option>'+PLANS.map(p=>`<option>Plan ${p.id}</option>`).join("")+SERVICES.map(s=>`<option>${s[1]}</option>`).join("")+"<option>Otros procesos</option>";
function renderPlans(){
 $("#pl").innerHTML=PLANS.map((p,i)=>{const x=price(p);return `<div class="plan${p.hot?" hot":""}" data-i2="${i}">${p.hot?'<span class="tag">MÁS POPULAR</span>':""}<h3 style="font-size:1.1rem">${p.id}</h3><div class="price">${x.big}<small>${x.sm}</small></div><div class="bill">${x.bill}</div><p>${p.d}</p><ul>${p.f.map(f=>`<li>${ic("check")}${f}</li>`).join("")}</ul><div class="row"><button class="btn${p.hot?" p":""}" data-c="${i}">${p.m?"Elegir "+p.id:"Solicitar presupuesto"} ${ic("up")}</button><button class="btn" data-o="${i}" style="border-style:dashed">Ver qué incluye</button></div></div>`}).join("");
}
function renderTable(){
 const p=PLANS[cur],x=price(p);
 $("#dt").textContent="Plan "+p.id;$("#dd").textContent=p.d;
 $("#tb").innerHTML="<thead><tr><th>Qué incluye</th>"+PLANS.map((q,i)=>`<th class="${i==cur?"on":""}">${q.id}</th>`).join("")+"</tr></thead><tbody>"+ROWS.map(r=>"<tr><td>"+r[0]+"</td>"+[1,2,3].map(i=>{const v=r[i],c=i-1==cur?"on ":"";return v===true?`<td class="${c}ok" aria-label="Incluido">✓</td>`:v===false?`<td class="${c}no" aria-label="No incluido">—</td>`:`<td class="${c}">${v}</td>`}).join("")+"</tr>").join("")+"</tbody>";
 $("#dp").textContent=x.big+x.sm;$("#db").textContent=x.bill;$("#dc").textContent=p.m?"Elegir "+p.id:"Solicitar presupuesto";
}
function setBilling(a){annual=a;$("#bm").setAttribute("aria-pressed",!a);$("#ba").setAttribute("aria-pressed",a);renderPlans();if($("#dlg").open)renderTable()}
function choose(i){$("#dlg").open&&$("#dlg").close();$("#ss").value="Plan "+PLANS[i].id;$("#contacto").scrollIntoView();setTimeout(()=>document.querySelector("[name=n]").focus({preventScroll:true}),500)}
renderPlans();
$("#bm").onclick=()=>setBilling(false);$("#ba").onclick=()=>setBilling(true);
$("#pl").addEventListener("click",e=>{
 const c=e.target.closest("[data-c]");if(c)return choose(+c.dataset.c);
 const card=e.target.closest(".plan");if(card){cur=+card.dataset.i2;renderTable();$("#dlg").showModal()}
});
$("#dx").onclick=()=>$("#dlg").close();
$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg")e.target.close()});
$("#dc").onclick=()=>choose(cur);

/* ===== NAVEGACIÓN ACTIVA ===== */
const links=[...document.querySelectorAll("#nv a")];
const nvObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
["top","servicios","proceso","precios","herramientas","contacto"].forEach(id=>nvObs.observe(document.getElementById(id)));

/* ===== FORMULARIO (abre tu correo con los datos; sustitúyelo por tu backend/Formspree si prefieres) ===== */
$("#fm").addEventListener("submit",e=>{
 e.preventDefault();const f=e.target,s=$("#fs");s.className="";
 if(!f.n.value.trim()||!/^\S+@\S+\.\S+$/.test(f.c.value)||!f.s.value||!f.p.checked){s.className="er";s.textContent="Revisa tu nombre, un correo válido, el servicio y la casilla de privacidad.";return}
 const body=`Nombre: ${f.n.value}\nEmpresa: ${f.e.value}\nCorreo: ${f.c.value}\nTeléfono: ${f.t.value}\nInterés: ${f.s.value}\n\n${f.m.value}`;
 location.href=`mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent("Solicitud web: "+f.s.value)}&body=${encodeURIComponent(body)}`;
 s.textContent="Se abrirá tu correo con la solicitud lista para enviar.";
});

/* ===== ASISTENTE IA (Groq) ===== */
const SYSTEM=`Eres el asistente virtual de Resolvia, una agencia que automatiza empresas con inteligencia artificial. Respondes SIEMPRE en español, con tono cercano, claro y breve (máximo 4-5 frases).
Solo hablas de Resolvia, sus servicios, planes y cómo trabaja. Si te preguntan algo que no sabes o que no está aquí, no lo inventes: dilo y sugiere solicitar presupuesto en el formulario de contacto (${CONFIG.EMAIL}). Si preguntan algo ajeno a Resolvia, indica amablemente que solo puedes ayudar con dudas sobre la empresa.
SERVICIOS:\n${SERVICES.map(s=>"- "+s[1]+": "+s[2]).join("\n")}
PLANES (precio mensual; pago anual = 2 meses gratis, es decir 10 mensualidades):
${PLANS.map(p=>"- "+p.id+": "+(p.m?p.m+" €/mes o "+p.m*10+" €/año":"presupuesto a medida")+". "+p.d+" Incluye: "+p.f.join("; ")+".").join("\n")}
HERRAMIENTAS con las que trabajamos: ${TOOLS.map(t=>t[0]).join(", ")}.
CÓMO TRABAJAMOS: ${STEPS.map((s,i)=>(i+1)+") "+s[0]+": "+s[1]).join(" ")}
BENEFICIOS: ahorrar tiempo, reducir errores, trabajar de forma inteligente y escalar la empresa.
No prometas plazos, descuentos ni resultados concretos que no figuren aquí.`;
const hist=[],ms=$("#ms");
function say(t,w){const d=document.createElement("div");d.className="m "+w;d.textContent=t;ms.append(d);ms.scrollTop=ms.scrollHeight;return d}
function openChat(o){$("#cw").classList.toggle("open",o);$("#cb").setAttribute("aria-expanded",o);if(o){$("#ci").focus();if(!ms.children.length){say("¡Hola! Soy el asistente de Resolvia. Pregúntame por nuestros servicios, planes o cómo podemos automatizar tu negocio.","b");$("#sg").innerHTML=["¿Qué incluye el plan Business?","¿Cuánto cuesta el plan anual?","¿Con qué herramientas trabajáis?"].map(q=>`<button type="button">${q}</button>`).join("")}}}
$("#cb").onclick=()=>openChat(!$("#cw").classList.contains("open"));$("#cx").onclick=()=>openChat(false);
$("#sg").onclick=e=>{if(e.target.tagName=="BUTTON"){$("#ci").value=e.target.textContent;$("#cf").requestSubmit()}};
$("#cf").addEventListener("submit",async e=>{
 e.preventDefault();const i=$("#ci"),q=i.value.trim();if(!q)return;i.value="";$("#sg").innerHTML="";
 say(q,"u");hist.push({role:"user",content:q});const w=say("Escribiendo…","b");
 if(!CONFIG.GROQ_API_KEY&&CONFIG.ENDPOINT.includes("groq.com")){w.textContent="El asistente aún no está conectado. Mientras tanto, escríbenos desde el formulario de contacto.";hist.pop();return}
 try{
  const r=await fetch(CONFIG.ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",...(CONFIG.GROQ_API_KEY&&{Authorization:"Bearer "+CONFIG.GROQ_API_KEY})},body:JSON.stringify({model:CONFIG.MODEL,temperature:.3,max_tokens:400,messages:[{role:"system",content:SYSTEM},...hist.slice(-10)]})});
  if(!r.ok)throw new Error(r.status);
  const a=(await r.json()).choices[0].message.content.trim();hist.push({role:"assistant",content:a});w.textContent=a;
 }catch(err){hist.pop();w.textContent="No he podido responder ahora mismo. Inténtalo de nuevo o escríbenos desde el formulario de contacto."}
 ms.scrollTop=ms.scrollHeight;
});
hydrate();
