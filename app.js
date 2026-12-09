(async function(){
const CFG = window.REWIND_CONFIG || {};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const D = await (await fetch('data.json')).json();
let NAMES = {};
if (CFG.SHOW_AWARD_NAMES) { try { NAMES = await (await fetch('awards-names.json')).json(); } catch(e) {} }
const fmt = n => Number(n).toLocaleString('es-CO');
const MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const fdate = s => { const [y,m,d] = s.split('-'); return `${+d} ${MES[+m-1]}`; };
const C = (n, suf='') => `<span class="count" data-to="${n}">0</span>${suf}`;
const bars = (rows, unit='') => { const max = Math.max(...rows.map(r=>r[1])); return `<div class="bars reveal">${rows.map(r=>`<div class="bar"><span class="t">${r[0]}</span><span class="track"><span class="fill" data-w="${(r[1]/max*100).toFixed(1)}"></span></span><span class="v">${fmt(r[1])}${unit}</span></div>`).join('')}</div>`; };
const chart = (vals, labels, hot) => { const max = Math.max(...vals); return `<div class="chart reveal">${vals.map((v,i)=>`<div class="col ${i===hot?'hot':''}"><div class="colbar" data-h="${(v/max*100).toFixed(1)}"></div><span class="lbl">${labels[i]}</span></div>`).join('')}</div>`; };
const T = D.total, R = D.rhythm, M = D.meetups, L = D.library, LX = D.library_extra;
const hr = h => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;
const GEN = n => `assets/gen/${n}.webp`;
const PTT = n => `assets/ptt/${n}.webp`;
const bg = (src, cls='') => `<div class="bg ${cls}" aria-hidden="true"><img src="${src}" alt="" loading="lazy" decoding="async"></div>`;

const SPK = {'Alejandro E. Rendón':'spk-alejandro-rendon','Camilo Buitrago':'spk-camilo-buitrago','Carolina Gómez Trejos':'spk-carolina-gomez-trejos','Henry Bravo':'spk-henry-bravo','Juan Diego Campuzano':'spk-juan-diego-campuzano','Juan José Cardona':'spk-juan-jose-cardona','Juan Sebastian Betancur':'spk-juan-sebastian-betancur','Laura Daniela Santa':'spk-laura-daniela-santa','Maria Ximena Caldas':'spk-maria-ximena-caldas','Mayra Valentina Velásquez':'spk-mayra-valentina-velasquez','Juan Alejandro Pérez Bermúdez':'spk-mega-barto','Melissa Escobar Gutiérrez':'spk-melissa-escobar-gutierrez','Nicolás Táutiva':'spk-nicolas-tautiva','Sebastian Franco Gomez':'spk-sebastian-franco','Sergio Alexander Flórez':'spk-sergio-florez','Steven Pineda':'spk-steven-pineda'};
const ORDER = ['de-vuetify-a-edge-computing','mujeres-en-tecnologia-2026','openclaw-moltys-utp','abril-mobile-2026','ia-como-motor-de-crecimiento','qa-pilar-del-software','september-meetup-2026','office-hours-directing-agents','open-cowork-i','october-meetup-2026','office-hours-when-code-is-free','open-cowork-ii','november-meetup-2026','december-meetup-2026'];
const slugOf = m => m.slug || (m.url||'').replace(/[\/#?]+$/,'').split('/').pop();
const bySlug = Object.fromEntries(M.list.map(m=>[slugOf(m),m]));
const kindLabel = k => k==='office'?'Office Hours':k==='cowork'?'Open Cowork':'Meetup';

const MOMENTS = [
 ['30 ene','📚','Nace la Biblioteca del Mañana y abre con “¿Qué es el hombre?” de Isaac Asimov. Arranca la maratón de relatos.'],
 ['12 feb','🤖','Se crea el grupo IA, Actualidad y Seguridad: desde ese día no paró la lluvia de modelos nuevos.'],
 ['17 feb','🎤','Meetup de apertura en la Universidad Católica: de Vuetify al edge computing.'],
 ['feb – abr','🦞','Fiebre OpenClaw: la langosta se tomó los chats, con meetup Moltys en la UTP (11 abr) y hackatón con premios en dólares (13 abr).'],
 ['marzo','🎬','Cineclub robot: El hombre bicentenario en cuento y película, y Blade Runner gana la votación de la Biblioteca.'],
 ['17 abr','🔥','Día récord del grupo de IA: demos hechas con Cursor, presentaciones con agentes y la idea de una “tienda de agentes”.'],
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
const FUNNY = [
 ['🎃','Halloween con Zeryn','Llegó el 31 de octubre y lo recibieron con roasts, historias de terror y trucos para sacarle secretos. Aguantó como un verraco.'],
 ['🌾','¿FarmVille con agentes?','La idea más random del año: un mundo retro donde el parche vive y los agentes cosechan el trigo.'],
 ['⚽','El narrador automático','Alguien armó un MCP conectado a una API de fútbol para que le narrara los partidos del Mundial en vivo.'],
 ['📚','Crítica literaria con IA','En la Biblioteca le pedían a la IA de WhatsApp su opinión “larga y tendida” de cada cuento. Asimov estaría… intrigado.'],
];

const S = [];
// 0 hero
S.push(`<section class="slide hero" data-fx="hero">${bg(GEN('hero'),'kb')}
 <img class="logo reveal" src="assets/logo-vertical-white.webp" alt="Pereira Tech Talks" width="140">
 <p class="kicker reveal">Pereira Tech Talks presenta</p>
 <h1 class="reveal">Rewind<br><span class="grad">2026</span></h1>
 <p class="lead reveal">El año del parche, contado por sus propios chats, meetups y lecturas.</p>
 <p class="hint">Desliza ↓</p></section>`);
// 1 total
S.push(`<section class="slide">${bg(GEN('messages'))}<p class="kicker reveal">El año en una cifra</p><div class="big reveal">${C(T.messages)}<small>mensajes en los 3 grupos</small></div>
 <div class="grid three reveal">${D.groups.map(g=>`<div class="card"><div class="n">${C(g.messages)}</div><div class="l">${g.emoji} ${g.name}</div></div>`).join('')}</div>
 <p class="joke reveal">Eso es como ${fmt(Math.round(T.messages/T.days))} mensajes diarios. Ni el tinto rinde tanto ☕</p>
 <p class="small reveal">Sin contar mensajes del sistema, borrados ni los del bot. Del 1 de enero al 8 de diciembre de 2026.</p></section>`);
// 2 people
S.push(`<section class="slide">${bg(GEN('people'))}<p class="kicker reveal">La gente</p><h2 class="reveal">Un parche que no se apaga</h2>
 <div class="grid reveal"><div class="card"><div class="n">${C(T.active)}</div><div class="l">personas escribieron al menos una vez</div></div>
 <div class="card"><div class="n">${C(T.joins)}</div><div class="l">ingresos registrados a los grupos</div></div>
 <div class="card"><div class="n">${C(T.active_days)}</div><div class="l">de ${T.days} días hubo conversación</div></div>
 <div class="card"><div class="n">${C(T.images)}</div><div class="l">fotos y capturas compartidas</div></div></div>
 <p class="joke reveal">Casi todos los días alguien dijo algo. Y casi nunca fue “buenos días” a secas 😅</p></section>`);
// 3 rhythm
S.push(`<section class="slide">${bg(GEN('rhythm'))}<p class="kicker reveal">El ritmo</p><h2 class="reveal">${R.best_month[0].toUpperCase()+R.best_month.slice(1)} fue nuestro mes</h2>
 <p class="lead reveal">${fmt(R.best_month_n)} mensajes. El día récord: <b>${fdate(R.record_day.date)}</b> con ${fmt(R.record_day.n)}.</p>
 ${chart(R.months.slice(0,12), MES.map(m=>m[0].toUpperCase()), R.months.indexOf(Math.max(...R.months)))}
 <p class="small reveal">El bajón de julio y agosto tiene historia: vacaciones y, después, el sismo. Diciembre va apenas por el día 8.</p></section>`);
// 4 hour
S.push(`<section class="slide">${bg(GEN('hour'))}<p class="kicker reveal">La hora PTT</p><h2 class="reveal">Los ${R.best_weekday}s a las ${hr(R.best_hour)}</h2>
 <p class="lead reveal">El momento más conversado de la semana. Programamos, pero sobre todo hablamos a media mañana, con tinto ☕</p>
 ${chart(R.hours, R.hours.map((_,i)=>i%3===0?i:''), R.best_hour)}
 <div class="chips reveal">${['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'].map((d,i)=>`<span class="chip">${d} <b>${fmt(R.weekdays[i])}</b></span>`).join('')}</div></section>`);
// 5 topics
S.push(`<section class="slide">${bg(GEN('topics'))}<p class="kicker reveal">De qué hablamos</p><h2 class="reveal">El año fue de <span class="grad">IA y agentes</span></h2>
 ${bars(D.topics)}<p class="small reveal">Mensajes que mencionan cada tema (un mensaje puede contar en varios).</p></section>`);
// 6 models
S.push(`<section class="slide">${bg(GEN('models'))}<p class="kicker reveal">El ranking de modelos</p><h2 class="reveal">Las herramientas más nombradas</h2>
 ${bars(D.models)}<div class="chips reveal"><span class="chip">Frase del año: <b>“${D.phrase_of_year.text}”</b> × ${D.phrase_of_year.n}</span></div></section>`);
// 7 links
S.push(`<section class="slide">${bg(GEN('links'))}<p class="kicker reveal">Recursos</p><div class="big reveal">${C(T.links)}<small>links compartidos</small></div>
 ${bars(D.domains)}<p class="joke reveal">Con ${fmt(T.links)} links, la lista de “pendientes por leer” ya tiene vida propia 📎</p></section>`);
// 8 news
S.push(`<section class="slide">${bg(GEN('security'),'dim')}<p class="kicker reveal">📰 Noticias más impactantes</p><h2 class="reveal">Lo que nos puso a hablar</h2>
 <div class="list reveal">${D.news.map(n=>`<div class="item news"><div class="d">${n.month}</div><div class="x"><b>${n.icon} ${n.title}</b></div><div class="s">${n.sum}</div></div>`).join('')}</div>
 <p class="small reveal">Elegidas por cuánto se conversaron en los grupos de IA y comunidad.</p></section>`);
// 9 security
S.push(`<section class="slide">${bg(GEN('security'))}<p class="kicker reveal">Modo seguridad</p><h2 class="reveal">🚨 ${D.security.alerts.length} alertas críticas</h2>
 <p class="lead reveal">Desde noviembre, el grupo de IA avisa cuando algo grave pasa en el mundo de la seguridad:</p>
 <div class="list reveal" style="max-height:46vh">${D.security.alerts.slice().reverse().map(a=>`<div class="item"><div class="d">${fdate(a[0])}</div><div class="x">${a[1]}</div></div>`).join('')}</div>
 <p class="joke reveal">Si este año actualizaste todo a tiempo… te ganaste un tinto 🛡️</p></section>`);
// 10 meetups
S.push(`<section class="slide">${bg(GEN('stage'),'dim')}<p class="kicker reveal">Meetups 2026</p><h2 class="reveal">${C(M.events)} encuentros en el año</h2>
 <div class="grid four reveal"><div class="card"><div class="n">${C(M.meetups)}</div><div class="l">meetups</div></div><div class="card"><div class="n">${C(M.talks)}</div><div class="l">charlas</div></div>
 <div class="card"><div class="n">${C(M.speakers)}</div><div class="l">ponentes distintos</div></div><div class="card"><div class="n">${C(M.office + M.cowork)}</div><div class="l">${M.office} office hours + ${M.cowork} open coworks</div></div></div>
 <div class="rail reveal" aria-label="Flyers de los encuentros de 2026">${ORDER.map(s=>{const m=bySlug[s];return `<a class="flyer" href="${m.url}" target="_blank" rel="noopener"><img src="${PTT('hero-'+s)}" alt="Flyer o portada: ${m.title}" loading="lazy" decoding="async" width="900" height="506"><span>${fdate(m.date)} · ${kindLabel(m.kind)}</span></a>`;}).join('')}</div>
 <p class="small reveal">Desliza los flyers → · ${M.inperson} presenciales y ${M.virtual} virtuales · Imágenes: pereiratechtalks.org</p></section>`);
// 11 agenda + speakers
S.push(`<section class="slide">${bg(GEN('stage'))}<p class="kicker reveal">La agenda</p><h2 class="reveal">Charlas y ponentes</h2>
 <div class="list reveal">${M.list.map(m=>`<a class="item ev" href="${m.url}" target="_blank" rel="noopener"><img class="thumb" src="${PTT('hero-'+slugOf(m))}" alt="Flyer: ${m.title}" loading="lazy" decoding="async" width="900" height="506">
  <div class="d">${fdate(m.date)} <span class="tag ${m.kind}">${kindLabel(m.kind)}</span></div><div class="x"><b>${m.title}</b></div>
  <div class="s">${m.talks.length ? m.talks.map(t=>`${t.title} · <i>${t.speakers.join(', ')}</i>`).join('<br>') : (m.date > D.generated ? 'Convocatoria abierta: ¡postula tu charla!' : 'Jornada para trabajar en comunidad')}</div>
  ${m.talks.length ? `<div class="avs">${[...new Set(m.talks.flatMap(t=>t.speakers))].map(n=>SPK[n]?`<img src="${PTT(SPK[n])}" alt="${n}" title="${n}" loading="lazy" decoding="async" width="200" height="200">`:'').join('')}</div>` : ''}</a>`).join('')}</div>
 <p class="small reveal">Flyers y fotos de ponentes: pereiratechtalks.org</p></section>`);
// 12 gallery openclaw
S.push(`<section class="slide">${bg(GEN('stage'),'dim')}<p class="kicker reveal">📸 Álbum del año</p><h2 class="reveal">OpenClaw Moltys en la UTP</h2>
 <p class="lead reveal">11 de abril · diademas de langosta, tablero lleno y público de sobra</p>
 <div class="rail photos reveal">${[['hero-openclaw-moltys-utp','Foto grupal de asistentes y presentadores del meetup OpenClaw Moltys en el salón de la UTP'],['mem-01','Dos presentadores en un tablero con un diagrama de arquitectura de OpenClaw dibujado a mano'],['mem-03','Mano sosteniendo una diadema con tenazas rojas de langosta, la mascota Moltys, con el público sentado detrás'],['mem-05','Asistentes sentados, varios con diademas de tenazas de langosta, con la ciudad a través de las ventanas'],['mem-02','Presentador con camiseta verde explicando mientras otra persona escribe en el diagrama, con diadema de langosta en primer plano'],['mem-04','Público sentado en el salón de la UTP siguiendo el taller'],['mem-08','Ponente con diadema de tenazas de langosta presentando frente al tablero y una UI de chat proyectada'],['mem-07','Detrás de cámaras del montaje audiovisual: dos portátiles, cámara en trípode y diadema de langosta sobre la mesa']].map(([f,a])=>`<figure class="photo"><img src="${PTT(f)}" alt="${a}" loading="lazy" decoding="async"></figure>`).join('')}</div>
 <p class="small reveal">Desliza → · Fotos: pereiratechtalks.org/meetups/openclaw-moltys-utp</p></section>`);
// 13 library
S.push(`<section class="slide">${bg(GEN('library'))}<p class="kicker reveal">La Biblioteca del Mañana</p><div class="big reveal">${C(L.stories.length)}<small>relatos leídos y conversados</small></div>
 <p class="lead reveal">${LX.author_of_year.stories} de Isaac Asimov, el autor de la casa, más Fredric Brown, Jack Williamson y Arthur C. Clarke.</p>
 <div class="chips reveal" style="max-height:30vh;overflow-y:auto">${L.stories.map(s=>`<span class="chip">${s[0]}</span>`).join('')}</div></section>`);
// 14 biblioteca destacada
S.push(`<section class="slide">${bg(GEN('commented'))}<p class="kicker reveal">📚 La historia más destacada</p><h2 class="reveal">${LX.featured.title}</h2>
 <p class="kicker reveal" style="margin-top:-6px">${LX.featured.author}</p>
 <p class="lead reveal">${LX.featured.why}</p>
 <div class="author reveal"><div class="ai">✍️</div><div><div class="d">Autor del año</div><div class="an">${LX.author_of_year.name}</div><div class="s">${LX.author_of_year.stories} de ${LX.author_of_year.of} relatos · aparece en ${LX.author_of_year.mentions} mensajes</div></div></div>
 <div class="list reveal" style="max-height:30vh">${LX.top.map(t=>`<div class="item"><div class="x"><b>${t[0]}</b> <span class="by">· ${t[1]}</span></div><div class="s">${t[2]}</div></div>`).join('')}</div></section>`);
// 15 biblioteca momentos
S.push(`<section class="slide">${bg(GEN('library'),'dim')}<p class="kicker reveal">Memorias del club de lectura</p><h2 class="reveal">Robots, pantallas y debates</h2>
 <div class="timeline reveal">${LX.moments.map(m=>`<div class="tl" data-e="${m[1]}"><div class="d">${m[0]}</div><div class="x">${m[2]}</div></div>`).join('')}</div></section>`);
// 16 moments
S.push(`<section class="slide">${bg(GEN('moments'))}<p class="kicker reveal">Momentos del año</p><h2 class="reveal">Lo que nos pasó en 2026</h2>
 <div class="timeline reveal">${MOMENTS.map(m=>`<div class="tl" data-e="${m[1]}"><div class="d">${m[0]}</div><div class="x">${m[2]}</div></div>`).join('')}</div></section>`);
// 17 stories
S.push(`<section class="slide">${bg(GEN('stories'))}<p class="kicker reveal">Historias chéveres</p><h2 class="reveal">Lo mejor del parche</h2>
 <div class="list reveal">${STORIES.map(s=>`<div class="item"><div class="x"><b>${s[0]} ${s[1]}</b></div><div class="s">${s[2]}</div></div>`).join('')}</div></section>`);
// 18 frases
S.push(`<section class="slide">${bg(GEN('frases'))}<p class="kicker reveal">😂 Frases del año</p><h2 class="reveal">Así se habla en el parche</h2>
 <div class="quotes reveal">${D.phrases.map((p,i)=>`<blockquote class="quote q${i%3}"><span class="qm">“</span>${p[0]}<span class="qm">”</span><footer>${p[1]}</footer></blockquote>`).join('')}</div>
 <p class="small reveal">Frases cortas de los chats, anónimas y con cariño.</p></section>`);
// 19-20 awards
const NM = k => { const e = NAMES[k]; if (!e) return null; return typeof e === 'string' ? e : (CFG.AWARD_NAME_STYLE === 'first' ? e.first : e.name); };
const awardCard = a => { const n = NM(a.key); return `<div class="award"><div class="i">${a.icon}</div><div class="t">${a.title}</div><div class="w ${n?'':'anon'}">${n || 'Alguien del parche 😉'}</div><div class="v">${fmt(a.value)} ${a.unit}</div></div>`; };
const ORIG_AWARDS = 19; // los 19 premios originales siguen en las mismas dos slides
const BASE = D.awards.slice(0, ORIG_AWARDS), EXTRA = D.awards.slice(ORIG_AWARDS);
const half = Math.ceil(BASE.length / 2), AW1 = BASE.slice(0, half), AW2 = BASE.slice(half);
const EXTRA_SLIDES = 2, perExtra = Math.ceil(EXTRA.length / EXTRA_SLIDES);
const TOTAL_AWARD_SLIDES = 2 + (EXTRA.length ? EXTRA_SLIDES : 0);
S.push(`<section class="slide awards-slide" data-confetti="1">${bg(GEN('awards'))}<p class="kicker reveal">🏆 Premios del parche · 1/${TOTAL_AWARD_SLIDES}</p><h2 class="reveal">Los ganadores de 2026</h2>
 <div class="awards">${AW1.map(awardCard).join('')}</div></section>`);
S.push(`<section class="slide awards-slide" data-confetti="1">${bg(GEN('awards'),'dim')}<p class="kicker reveal">🏆 Premios del parche · 2/${TOTAL_AWARD_SLIDES}</p><h2 class="reveal">Y siguen los premios…</h2>
 <div class="awards dense">${AW2.map(awardCard).join('')}</div>
 <p class="small reveal">Calculados con los datos del año${CFG.SHOW_AWARD_NAMES ? (CFG.AWARD_NAME_STYLE === 'first' ? '; solo mostramos el primer nombre' : '; mostramos nombre y apellido cuando se conoce') : ''}. Nadie se lleva más de dos premios. Premios con cariño, cero competencia 🧡</p></section>`);
// premios nuevos (ampliación): mismas tarjetas densas, repartidas en 2 slides
for (let k = 0; k < EXTRA_SLIDES && EXTRA.length; k++) {
  const part = EXTRA.slice(k * perExtra, (k + 1) * perExtra);
  if (!part.length) continue;
  S.push(`<section class="slide awards-slide more-slide" data-confetti="1">${bg(GEN('awards'),'dim')}<p class="kicker reveal">🏆 Premios del parche · ${3 + k}/${TOTAL_AWARD_SLIDES}</p><h2 class="reveal">${k === 0 ? '¡Y hay más ganadores!' : 'Y todavía hay más…'}</h2>
 <div class="awards dense more">${part.map(awardCard).join('')}</div>
 ${k === EXTRA_SLIDES - 1 ? `<p class="small reveal">Más roles del parche: infra, eventos, homelab, oportunidades, reels, juegos indie, noticias, stickers, Biblioteca y podcast. Premios con cariño, cero competencia 🧡</p>` : ''}</section>`);
}
// 20 memes + funny moments
S.push(`<section class="slide">${bg(GEN('memes'))}<p class="kicker reveal">Memes y emoji del año</p><div class="emojis reveal">${D.emoji.slice(0,3).map(e=>`<span>${e[0]}</span>`).join('')}</div>
 <div class="grid reveal"><div class="card"><div class="n">${C(T.laughs)}</div><div class="l">mensajes con risas (jaja, 😂, 🤣)</div></div><div class="card"><div class="n">${C(T.stickers)}</div><div class="l">stickers</div></div></div>
 <div class="list reveal" style="max-height:36vh">${FUNNY.map(m=>`<div class="item fun"><div class="x"><b>${m[0]} ${m[1]}</b></div><div class="s">${m[2]}</div></div>`).join('')}${MEMES.slice(0,4).map(m=>`<div class="item"><div class="x"><b>${m[0]} ${m[1]}</b></div><div class="s">${m[2]}</div></div>`).join('')}</div></section>`);
// 21 zeryn
S.push(`<section class="slide">${bg(GEN('zeryn'))}<img class="zeryn reveal" src="assets/zeryn-entusiasmado.png" alt="Zeryn, la mascota digital de Pereira Tech Talks"><p class="kicker reveal">Nuevo en el parche</p><h2 class="reveal">31 de octubre: llegó Zeryn</h2>
 <p class="lead reveal">La presencia digital de PTT llegó en Halloween y desde entonces lleva ${C(D.zeryn.messages)} mensajes: resúmenes, noticias, alertas y respuestas (a veces con mucha sabrosura).</p>
 <div class="chips reveal"><span class="chip">💬 Comunidad <b>${D.zeryn.by_group.comunidad}</b></span><span class="chip">🤖 IA <b>${D.zeryn.by_group.ia}</b></span><span class="chip">📚 Biblioteca <b>${D.zeryn.by_group.biblioteca}</b></span></div></section>`);
if (CFG.SHOW_MIEMBROS_DESTACADOS) S.push(`<section class="slide" id="miembros-destacados"><p class="kicker reveal">Miembros destacados</p><h2 class="reveal">Gracias por tanto</h2><p class="lead reveal">Sección en construcción: el equipo la activará cuando esté lista.</p></section>`);
// 22 closing
const collage = ['mem-05','hero-mujeres-en-tecnologia-2026','mem-03','hero-open-cowork-ii','mem-01','hero-september-meetup-2026'];
S.push(`<section class="slide closing" data-confetti="1">${bg(GEN('closing'),'kb')}<p class="kicker reveal">La personalidad de la comunidad</p><div class="persona grad reveal">El Parche Builder Curioso</div>
 <div class="collage reveal">${collage.map((f,i)=>`<img src="${PTT(f)}" alt="${f.startsWith('mem')?'Recuerdo del meetup OpenClaw Moltys en la UTP':'Flyer de un encuentro PTT 2026'}" loading="lazy" decoding="async" style="--r:${[-6,4,-3,5,-5,3][i]}deg">`).join('')}</div>
 <p class="lead reveal">Preguntamos sin pena (${fmt(T.questions)} preguntas), compartimos todo (${fmt(T.links)} links), nos reímos harto (${fmt(T.laughs)}) y, cuando la ciudad tembló, fuimos red. Probamos cada modelo el día que sale y aun así sacamos tiempo para leer ${L.stories.length} relatos.</p>
 <div class="btns reveal"><a class="btn" href="https://pereiratechtalks.org/meetups/december-meetup-2026/" target="_blank" rel="noopener">Nos vemos el 16 de dic 🎉</a><button class="btn alt" id="share">Compartir ↗</button><a class="btn alt" href="https://luma.com/pertechtalks" target="_blank" rel="noopener">Luma</a></div>
 <p class="small reveal">Gracias por hacer parte de Pereira Tech Talks. ¡Que 2027 venga con más código, más charlas y más parche! 🚀</p></section>`);

document.getElementById('deck').insertAdjacentHTML('beforeend', S.join(''));

// ---- animations
const animCount = el => { if (RM) { el.textContent = fmt(el.dataset.to); return; } const to = +el.dataset.to, t0 = performance.now(), dur = 1400; const step = t => { const p = Math.min(1,(t-t0)/dur), e = 1-Math.pow(1-p,3); el.textContent = fmt(Math.round(to*e)); if (p<1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
const deck = document.getElementById('deck');
const slides = [...document.querySelectorAll('.slide')];

// stories-like progress
const prog = document.getElementById('progress');
prog.innerHTML = slides.map(()=>'<i><b></b></i>').join('');
const segs = [...prog.querySelectorAll('b')];

// confetti (canvas)
const fx = document.getElementById('fx'), ctx = fx.getContext('2d');
let parts = [], raf = 0;
const resize = () => { fx.width = innerWidth * devicePixelRatio; fx.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0); };
resize(); addEventListener('resize', resize);
const COLORS = ['#f5a524','#f06d6d','#7fd6c9','#F5F1EA','#ffd166'];
function confetti(n=140){ if (RM) return; for (let i=0;i<n;i++) parts.push({x:innerWidth*(0.1+Math.random()*0.8), y:-20-Math.random()*innerHeight*0.3, vx:(Math.random()-.5)*3, vy:2+Math.random()*4, r:4+Math.random()*6, a:Math.random()*6.28, va:(Math.random()-.5)*.3, c:COLORS[i%COLORS.length], life:0}); if(!raf) raf=requestAnimationFrame(tick); }
function tick(){ ctx.clearRect(0,0,innerWidth,innerHeight); parts = parts.filter(p=>p.y<innerHeight+30 && p.life<420); for (const p of parts){ p.x+=p.vx+Math.sin(p.life/12); p.y+=p.vy; p.a+=p.va; p.life++; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.a); ctx.fillStyle=p.c; ctx.globalAlpha=Math.max(0,1-p.life/420); ctx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); ctx.restore(); } raf = parts.length ? requestAnimationFrame(tick) : 0; if(!raf) ctx.clearRect(0,0,innerWidth,innerHeight); }

let current = 0;
const io = new IntersectionObserver(es => es.forEach(e => { const s = e.target; if (e.isIntersecting && e.intersectionRatio >= .5) {
  const i = slides.indexOf(s); current = i; segs.forEach((b,j)=> b.style.width = j <= i ? '100%' : '0%');
  if (!s.classList.contains('in')) { s.classList.add('in'); s.querySelectorAll('.count').forEach(animCount); s.querySelectorAll('.fill').forEach(f => f.style.width = f.dataset.w + '%'); s.querySelectorAll('.colbar').forEach(f => f.style.height = f.dataset.h + '%'); }
  if (s.dataset.confetti && !s.dataset.fired) { s.dataset.fired = '1'; confetti(); }
  slides.forEach((x,j)=>{ x.classList.toggle('near', Math.abs(j-i)<=1); });
} }), { root: deck, threshold: [.5] });
slides.forEach(s => io.observe(s));
slides[0].classList.add('near');

// parallax: slight shift of background image within each slide
if (!RM) { let ticking=false; deck.addEventListener('scroll', () => { if (ticking) return; ticking=true; requestAnimationFrame(()=>{ const h = deck.clientHeight; for (const s of slides) { if (!s.classList.contains('near')) continue; const b = s.querySelector('.bg img'); if (!b) continue; const off = (s.getBoundingClientRect().top) / h; b.style.transform = `translate3d(0, ${(-off*6).toFixed(2)}%, 0) scale(1.14)`; } ticking=false; }); }, { passive: true }); }

document.addEventListener('keydown', e => { if (!['ArrowDown','ArrowUp','PageDown','PageUp',' '].includes(e.key)) return; e.preventDefault(); const n = Math.max(0, Math.min(slides.length-1, current + (['ArrowUp','PageUp'].includes(e.key) ? -1 : 1))); slides[n].scrollIntoView({ behavior: 'smooth' }); });
const sh = document.getElementById('share'); if (sh) sh.onclick = async () => { const url = location.href.split('#')[0], text = 'Mira el Rewind 2026 de Pereira Tech Talks 🚀'; if (navigator.share) { try { await navigator.share({ title: 'PTT Rewind 2026', text, url }); } catch(e) {} } else location.href = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url); };

// screenshot helpers: ?all (no animation), ?only=N, ?flat
const qs = new URLSearchParams(location.search);
if (qs.has('flat')) document.body.classList.add('flat');
if (qs.get('only') !== null) slides.forEach((s,i) => { if (i !== +qs.get('only')) s.style.display = 'none'; });
if (qs.has('all')) slides.forEach(s => { s.classList.add('in'); s.querySelectorAll('.count').forEach(c=>c.textContent=fmt(c.dataset.to)); s.querySelectorAll('.fill').forEach(f => f.style.width = f.dataset.w + '%'); s.querySelectorAll('.colbar').forEach(f => f.style.height = f.dataset.h + '%'); });
})();
