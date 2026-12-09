(async function(){
const CFG = window.REWIND_CONFIG || {};
const D = await (await fetch('data.json')).json();
let NAMES = {};
if (CFG.SHOW_AWARD_NAMES) { try { NAMES = await (await fetch('awards-names.json')).json(); } catch(e) {} }
const fmt = n => Number(n).toLocaleString('es-CO');
const MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fdate = s => { const [y,m,d] = s.split('-'); return `${+d} ${MES[+m-1]}`; };
const C = (n, suf='') => `<span class="count" data-to="${n}">0</span>${suf}`;
const bars = (rows, unit='') => { const max = Math.max(...rows.map(r=>r[1])); return `<div class="bars reveal">${rows.map(r=>`<div class="bar"><span class="t">${r[0]}</span><span class="track"><span class="fill" data-w="${(r[1]/max*100).toFixed(1)}"></span></span><span class="v">${fmt(r[1])}${unit}</span></div>`).join('')}</div>`; };
const chart = (vals, labels, hot) => { const max = Math.max(...vals); return `<div class="chart reveal">${vals.map((v,i)=>`<div class="col ${i===hot?'hot':''}"><div class="colbar" data-h="${(v/max*100).toFixed(1)}"></div><span class="lbl">${labels[i]}</span></div>`).join('')}</div>`; };
const T = D.total, R = D.rhythm, M = D.meetups, L = D.library;
const hr = h => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;

const MOMENTS = [
 ['30 ene','📚','Nace la Biblioteca del Mañana y abre con “¿Qué es el hombre?” de Isaac Asimov. Arranca la maratón de relatos.'],
 ['12 feb','🤖','Se crea el grupo IA, Actualidad y Seguridad: desde ese día no paró la lluvia de modelos nuevos.'],
 ['17 feb','🎤','Meetup de apertura en la Universidad Católica: de Vuetify al edge computing.'],
 ['feb – abr','🦞','Fiebre OpenClaw: la langosta se tomó los chats, con meetup Moltys en la UTP (11 abr) y hackatón con premios en dólares (13 abr).'],
 ['marzo','🎬','Cineclub robot: El hombre bicentenario en cuento y película, y Blade Runner gana la votación de la Biblioteca.'],
 ['17 abr','🔥','Día récord del grupo de IA: demos hechas con Cursor, presentaciones con agentes y la idea de una “tienda de agentes”.'],
 ['30 may','⚽','Se arma la Polla Mundialista PTT. Hubo quien conectó un MCP a una API de fútbol para que le narrara los partidos.'],
 ['24 jun','🧪','Meetup “QA: Pilar del software” en la UTP: calidad, open source y negocio.'],
 ['10 ago','💛','El sismo. El parche se volvió red de apoyo y el Pereira Tech Day 2026 quedó pospuesto: primero las personas.'],
 ['ago – sep','📡','La gran conversación de conectividad: Starlink, dos operadores, baterías y paneles para no quedarse sin internet.'],
 ['11 sep','🚗','Debate épico eléctrico vs. combustión: 212 mensajes en un solo día. Ese mismo día la Biblioteca votó volver a leer.'],
 ['23 sep','⚡','Cinco charlas relámpago virtuales: MCP en el celular, IA, LLMs, redes sin internet y carrera sin título.'],
 ['octubre','🧰','Herdr-manía y agentes en paralelo. El 16 de octubre fue el día más movido del año: 249 mensajes.'],
 ['15 oct','☕','Primer Open Cowork en Toco Madera: a trabajar juntos con tinto en mano.'],
 ['31 oct','🎃','Llega Zeryn en pleno Halloween y la comunidad lo pone a prueba: roasts, historias de terror y trucos para sacarle secretos.'],
 ['4 nov','🗺️','Segundo día más activo: cómo funciona Zeryn por dentro, el rastreo de buses en tiempo real y hasta el lore de Zelda.'],
 ['13 nov','🌾','Idea loca del año: un “FarmVille” retro de la comunidad donde los agentes cosechan el trigo.'],
 ['noviembre','🚨','Mes de alertas: Linux, Java, NGINX, Drupal, VMware… el grupo de IA se volvió el centro de mando de seguridad.'],
 ['16 dic','🎉','Meetup de cierre del año. La convocatoria está abierta: trae lo que construiste en 2026.'],
];
const STORIES = [
 ['🤝','Cuando tembló, el grupo respondió','Tras el sismo del 10 de agosto circularon apps para coordinar ayudas y hospedaje solidario, una guía de derechos para afectados, donaciones, insumos médicos, antenas satelitales y un webinar gratis para quienes perdieron el empleo.'],
 ['🛠️','Del susto salió código','Miembros construyeron herramientas para que los albergues publicaran lo que necesitaban y una app para reactivar la economía local después del sismo.'],
 ['🦞','La hackatón de la langosta','En abril, la comunidad se encerró a construir con OpenClaw, con premios en dólares para los tres primeros puestos.'],
 ['⚽','Fútbol + código','La Polla Mundialista PTT reunió al parche futbolero, y alguien terminó con un bot narrándole los partidos en vivo.'],
 ['🚀','Lanzar en público','Blogs, metodologías, proyectos open source y sitios rehechos con agentes: cada lanzamiento se celebró con aplausos y preguntas.'],
 ['💼','Chamba y oportunidades','Se compartieron vacantes, convocatorias y hackatones, y la pregunta de cómo conseguir el primer trabajo armó un hilo de consejos.'],
 ['🙋','Siempre hay alguien que responde',`De dónde conseguir un cable raro en Pereira a cómo correr Docker en otra máquina: ${fmt(T.questions)} preguntas en el año y el parche no dejó a nadie colgado.`],
 ['📚','La Biblioteca volvió',`Después de la pausa de mitad de año, una encuesta en septiembre juntó ${L.comeback_votes} votos y las lecturas regresaron.`],
];
const MEMES = [
 ['🦞','La langosta de OpenClaw','Mascota no oficial del primer semestre.'],
 ['💻','“Claude Code”','La frase del año: 117 veces en los chats.'],
 ['😅','La risa nerviosa','Emoji #1 del año: el oficial de “eso en producción no pasa”.'],
 ['🧰','Herdr hasta en la sopa','104 menciones, 66 solo en octubre.'],
 ['🆕','“¿Ya probaron el modelo nuevo?”','Cada semana salía uno y alguien ya lo estaba probando.'],
 ['🤖','Retar al bot','Desde su llegada, la comunidad no ha parado de intentar “hackear” a Zeryn con trucos de prompt.'],
 ['📖','La IA como crítica literaria','En la Biblioteca se volvió costumbre pedirle a la IA de WhatsApp su opinión de cada cuento.'],
 ['☕','Tinto y pico y placa','Lo más Pereira que se habló entre deploy y deploy.'],
];

const S = [];
S.push(`<section class="slide"><p class="kicker reveal">El año en una cifra</p><div class="big reveal">${C(T.messages)}<small>mensajes en los 3 grupos</small></div>
 <div class="grid three reveal">${D.groups.map(g=>`<div class="card"><div class="n">${C(g.messages)}</div><div class="l">${g.emoji} ${g.name}</div></div>`).join('')}</div>
 <p class="small reveal">Sin contar mensajes del sistema, borrados ni los del bot. Del 1 de enero al 8 de diciembre de 2026.</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">La gente</p><h2 class="reveal">Un parche que no se apaga</h2>
 <div class="grid reveal"><div class="card"><div class="n">${C(T.active)}</div><div class="l">personas escribieron al menos una vez</div></div>
 <div class="card"><div class="n">${C(T.joins)}</div><div class="l">ingresos registrados a los grupos</div></div>
 <div class="card"><div class="n">${C(T.active_days)}</div><div class="l">de ${T.days} días hubo conversación</div></div>
 <div class="card"><div class="n">${C(T.images)}</div><div class="l">fotos y capturas compartidas</div></div></div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">El ritmo</p><h2 class="reveal">${R.best_month[0].toUpperCase()+R.best_month.slice(1)} fue nuestro mes</h2>
 <p class="lead reveal">${fmt(R.best_month_n)} mensajes. El día récord: <b>${fdate(R.record_day.date)}</b> con ${fmt(R.record_day.n)}.</p>
 ${chart(R.months.slice(0,12), MES.map(m=>m[0].toUpperCase()), R.months.indexOf(Math.max(...R.months)))}
 <p class="small reveal">El bajón de julio y agosto tiene historia: vacaciones y, después, el sismo. Diciembre va apenas por el día 8.</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">La hora PTT</p><h2 class="reveal">Los ${R.best_weekday}s a las ${hr(R.best_hour)}</h2>
 <p class="lead reveal">El momento más conversado de la semana. Programamos, pero sobre todo hablamos a media mañana ☕</p>
 ${chart(R.hours, R.hours.map((_,i)=>i%3===0?i:''), R.best_hour)}
 <div class="chips reveal">${['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'].map((d,i)=>`<span class="chip">${d} <b>${fmt(R.weekdays[i])}</b></span>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">De qué hablamos</p><h2 class="reveal">El año fue de <span class="grad">IA y agentes</span></h2>
 ${bars(D.topics)}<p class="small reveal">Mensajes que mencionan cada tema (un mensaje puede contar en varios).</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">El ranking de modelos</p><h2 class="reveal">Las herramientas más nombradas</h2>
 ${bars(D.models)}<div class="chips reveal"><span class="chip">Frase del año: <b>“${D.phrase_of_year.text}”</b> × ${D.phrase_of_year.n}</span></div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Recursos</p><div class="big reveal">${C(T.links)}<small>links compartidos</small></div>
 ${bars(D.domains)}<p class="small reveal">X fue la fuente de noticias #1; YouTube, la biblioteca de charlas.</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Modo seguridad</p><h2 class="reveal">🚨 ${D.security.alerts.length} alertas críticas</h2>
 <p class="lead reveal">Desde noviembre, el grupo de IA avisa cuando algo grave pasa en el mundo de la seguridad:</p>
 <div class="list reveal">${D.security.alerts.slice().reverse().map(a=>`<div class="item"><div class="d">${fdate(a[0])}</div><div class="x">${a[1]}</div></div>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Meetups 2026</p><h2 class="reveal">${C(M.events)} encuentros en el año</h2>
 <div class="grid four reveal"><div class="card"><div class="n">${C(M.meetups)}</div><div class="l">meetups</div></div><div class="card"><div class="n">${C(M.talks)}</div><div class="l">charlas</div></div>
 <div class="card"><div class="n">${C(M.speakers)}</div><div class="l">ponentes distintos</div></div><div class="card"><div class="n">${C(M.office + M.cowork)}</div><div class="l">${M.office} office hours + ${M.cowork} open coworks</div></div></div>
 <p class="small reveal">${M.inperson} presenciales (UTP, Universidad Católica y Toco Madera) y ${M.virtual} virtuales. Fuente: pereiratechtalks.org</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">La agenda</p><h2 class="reveal">Charlas y ponentes</h2>
 <div class="list reveal">${M.list.map(m=>`<a class="item" style="text-decoration:none;color:inherit" href="${m.url}" target="_blank" rel="noopener"><div class="d">${fdate(m.date)} <span class="tag ${m.kind}">${m.kind==='office'?'Office Hours':m.kind==='cowork'?'Open Cowork':'Meetup'}</span></div>
  <div class="x"><b>${m.title}</b></div><div class="s">${m.talks.length ? m.talks.map(t=>`${t.title} · <i>${t.speakers.join(', ')}</i>`).join('<br>') : (m.date > D.generated ? 'Convocatoria abierta: ¡postula tu charla!' : 'Jornada para trabajar en comunidad')}</div><div class="s">📍 ${m.place}${m.recording?' · 🎬 con grabación':''}</div></a>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">La Biblioteca del Mañana</p><div class="big reveal">${C(L.stories.length)}<small>relatos leídos y conversados</small></div>
 <p class="lead reveal">${L.stories.filter(s=>s[1]==='Isaac Asimov').length} de Isaac Asimov, el autor de la casa (aparece en ${L.asimov_mentions} mensajes), más Fredric Brown, Jack Williamson y Arthur C. Clarke.</p>
 <div class="chips reveal" style="max-height:34vh;overflow-y:auto">${L.stories.map(s=>`<span class="chip">${s[0]}</span>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Lo más comentado</p><h2 class="reveal">Robots, pantallas y debates</h2>
 <div class="list reveal">${L.most_discussed.map(x=>`<div class="item"><div class="d">🔥 Top</div><div class="x"><b>${x[0]}</b></div><div class="s">${x[1]}</div></div>`).join('')}
 ${L.screen.map(x=>`<div class="item"><div class="d">🎬 Pantalla</div><div class="x"><b>${x[0]}</b></div><div class="s">${x[1]}</div></div>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Momentos del año</p><h2 class="reveal">Lo que nos pasó en 2026</h2>
 <div class="timeline reveal">${MOMENTS.map(m=>`<div class="tl" data-e="${m[1]}"><div class="d">${m[0]}</div><div class="x">${m[2]}</div></div>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Historias chéveres</p><h2 class="reveal">Lo mejor del parche</h2>
 <div class="list reveal">${STORIES.map(s=>`<div class="item"><div class="x"><b>${s[0]} ${s[1]}</b></div><div class="s">${s[2]}</div></div>`).join('')}</div></section>`);
S.push(`<section class="slide"><p class="kicker reveal">🏆 Premios del parche</p><h2 class="reveal">Los ganadores de 2026</h2>
 <div class="awards">${D.awards.map(a=>{ const n = NAMES[a.key]; return `<div class="award"><div class="i">${a.icon}</div><div class="t">${a.title}</div><div class="w ${n?'':'anon'}">${n || 'Alguien del parche 😉'}</div><div class="v">${fmt(a.value)} ${a.unit}</div></div>`;}).join('')}</div>
 <p class="small reveal">Calculados con los datos del año${CFG.SHOW_AWARD_NAMES?'; solo mostramos el primer nombre':''}. Premios con cariño, cero competencia 🧡</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">Memes y emoji del año</p><div class="emojis reveal">${D.emoji.slice(0,3).map(e=>`<span>${e[0]}</span>`).join('')}</div>
 <div class="grid reveal"><div class="card"><div class="n">${C(T.laughs)}</div><div class="l">mensajes con risas (jaja, 😂, 🤣)</div></div><div class="card"><div class="n">${C(T.stickers)}</div><div class="l">stickers</div></div></div>
 <div class="list reveal" style="max-height:34vh">${MEMES.map(m=>`<div class="item"><div class="x"><b>${m[0]} ${m[1]}</b></div><div class="s">${m[2]}</div></div>`).join('')}</div></section>`);
S.push(`<section class="slide"><img class="zeryn reveal" src="assets/zeryn-entusiasmado.png" alt="Zeryn"><p class="kicker reveal">Nuevo en el parche</p><h2 class="reveal">31 de octubre: llegó Zeryn</h2>
 <p class="lead reveal">La presencia digital de PTT llegó en Halloween y desde entonces lleva ${C(D.zeryn.messages)} mensajes: resúmenes, noticias, alertas y respuestas (a veces con mucha sabrosura).</p>
 <div class="chips reveal"><span class="chip">💬 Comunidad <b>${D.zeryn.by_group.comunidad}</b></span><span class="chip">🤖 IA <b>${D.zeryn.by_group.ia}</b></span><span class="chip">📚 Biblioteca <b>${D.zeryn.by_group.biblioteca}</b></span></div></section>`);
if (CFG.SHOW_MIEMBROS_DESTACADOS) S.push(`<section class="slide" id="miembros-destacados"><p class="kicker reveal">Miembros destacados</p><h2 class="reveal">Gracias por tanto</h2><p class="lead reveal">Sección en construcción: el equipo la activará cuando esté lista.</p></section>`);
S.push(`<section class="slide"><p class="kicker reveal">La personalidad de la comunidad</p><div class="persona grad reveal">El Parche Builder Curioso</div>
 <p class="lead reveal">Preguntamos sin pena (${fmt(T.questions)} preguntas), compartimos todo (${fmt(T.links)} links), nos reímos harto (${fmt(T.laughs)}) y, cuando la ciudad tembló, fuimos red. Probamos cada modelo el día que sale y aun así sacamos tiempo para leer ${L.stories.length} relatos.</p>
 <div class="btns reveal"><a class="btn" href="https://pereiratechtalks.org/meetups/december-meetup-2026/" target="_blank" rel="noopener">Nos vemos el 16 de dic 🎉</a><button class="btn alt" id="share">Compartir ↗</button><a class="btn alt" href="https://luma.com/pertechtalks" target="_blank" rel="noopener">Luma</a></div>
 <p class="small reveal">Gracias por hacer parte de Pereira Tech Talks. ¡Que 2027 venga con más código, más charlas y más parche! 🚀</p></section>`);
document.getElementById('deck').insertAdjacentHTML('beforeend', S.join(''));

const animCount = el => { const to = +el.dataset.to, t0 = performance.now(), dur = 1400; const step = t => { const p = Math.min(1,(t-t0)/dur), e = 1-Math.pow(1-p,3); el.textContent = fmt(Math.round(to*e)); if (p<1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const s = e.target; if (s.classList.contains('in')) return; s.classList.add('in');
  s.querySelectorAll('.count').forEach(animCount); s.querySelectorAll('.fill').forEach(f => f.style.width = f.dataset.w + '%'); s.querySelectorAll('.colbar').forEach(f => f.style.height = f.dataset.h + '%'); }), { threshold: .35 });
const slides = [...document.querySelectorAll('.slide')]; slides.forEach(s => io.observe(s));
const deck = document.getElementById('deck'), bar = document.querySelector('#progress div');
deck.addEventListener('scroll', () => { bar.style.width = (deck.scrollTop / (deck.scrollHeight - deck.clientHeight) * 100) + '%'; }, { passive: true });
document.addEventListener('keydown', e => { if (!['ArrowDown','ArrowUp','PageDown','PageUp',' '].includes(e.key)) return; e.preventDefault(); const i = Math.round(deck.scrollTop / deck.clientHeight); const n = Math.max(0, Math.min(slides.length-1, i + (['ArrowUp','PageUp'].includes(e.key) ? -1 : 1))); slides[n].scrollIntoView({ behavior: 'smooth' }); });
const sh = document.getElementById('share'); if (sh) sh.onclick = async () => { const url = location.href.split('#')[0], text = 'Mira el Rewind 2026 de Pereira Tech Talks 🚀'; if (navigator.share) { try { await navigator.share({ title: 'PTT Rewind 2026', text, url }); } catch(e) {} } else location.href = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url); };
if (location.search.includes('flat')) document.body.classList.add('flat');
const _o = new URLSearchParams(location.search).get('only'); if (_o !== null) slides.forEach((s,i) => { if (i !== +_o) s.style.display = 'none'; });
if (location.search.includes('all')) slides.forEach(s => { s.classList.add('in'); s.querySelectorAll('.count').forEach(c=>c.textContent=fmt(c.dataset.to)); s.querySelectorAll('.fill').forEach(f => f.style.width = f.dataset.w + '%'); s.querySelectorAll('.colbar').forEach(f => f.style.height = f.dataset.h + '%'); });
})();
