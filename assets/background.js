(() => {
'use strict';
const projects=[
{id:'smart-ipm',category:'professional',name:'Smart IPM',organisation:'Progressive Impact Corporation Berhad',duration:'March 2026 – Present',role:'R&D Software Developer — contributing across system design, full-stack development, APIs, data management, device integration, testing, and deployment.',description:'An IoT-enabled pest management platform designed to digitalise pest monitoring and operational workflows through remote trap monitoring, automated alerts, patrol management, and reporting.',features:['IoT trap monitoring','Automated alerts and notifications','Patrol and clearance management','Role-based access control','Site, zone, trap and device management','Operational dashboards and reporting'],contributions:['Contribute to frontend and backend development','Support RESTful APIs, database management, device integration, testing, and deployment'],stack:['Laravel','PHP','React','TypeScript','MySQL','REST API','IoT Integration'],image:'ioscoutlogo.jpg',imageAlt:'IO Scout logo used for Smart IPM',url:'https://ipm.io-scout.com/login'},
{id:'ia-vista',category:'professional',name:'IA Vista',organisation:'Progressive Impact Corporation Berhad',duration:'March 2026 – Present',role:'R&D Software Developer — contributing to full-stack delivery and industrial system integration.',description:'An industrial water treatment monitoring platform designed to centralise operational data, process visualisation, water quality monitoring, alert management, and reporting.',features:['Process visualisation','Water quality monitoring','Industrial telemetry integration','Alert management','Laboratory data management','Operational reports'],contributions:['Contribute to frontend and backend development','Support APIs, database management, integration, testing, and deployment'],stack:['Laravel','PHP','React','TypeScript','Inertia.js','MySQL'],image:'ioscoutlogo.jpg',imageAlt:'IO Scout logo used for IA Vista',url:'https://iavista.io-scout.com/login'},
{id:'sdl-ide',category:'professional',name:'SDL IDE',organisation:'Progressive Impact Corporation Berhad',duration:'May 2026 – Present',role:'R&D Software Developer — contributing to desktop application and device-integration development.',description:'An Electron-based desktop application designed to support hardware device configuration, serial communication, and device provisioning.',features:['Desktop application interface','Hardware device configuration','Serial communication','Device provisioning'],contributions:['Contribute to Electron desktop application development','Support device configuration and serial communication workflows'],stack:['Electron','JavaScript / TypeScript','Serial Communication'],image:'assets/sdlide-logo.png',imageAlt:'SDL IDE logo'},
{id:'ifama',category:'professional',name:'iFAMA',organisation:'5R Strategic Consultancy Sdn. Bhd.',duration:'December 2025 – February 2026',role:'Web Application Developer — contributed to Laravel application development and maintenance.',description:'A Laravel-based management system involving internal business workflows, dashboard development, backend enhancements, and automated PDF document generation.',features:['Internal business workflows','Management dashboards','RESTful APIs','Database management','Automated PDF generation'],contributions:['Developed and maintained Laravel-based application features','Contributed to debugging, optimisation, and code refactoring'],stack:['Laravel','PHP','Laravel Blade','REST API'],image:'ifamalogo.png',imageAlt:'iFAMA logo',url:'https://ifama.fama.gov.my/'},
{id:'urustani',category:'professional',name:'Urustani',organisation:'Singularity Aerotech Asia',duration:'March 2025 – August 2025',role:'Software Engineer Intern — contributed to UI/UX, Laravel development, field integration, and troubleshooting.',description:'An agricultural management platform supporting IoT environmental monitoring and agricultural operations, with contributions involving UI/UX redesign, Laravel backend enhancements, and mobile responsiveness.',features:['Agricultural operations support','IoT environmental monitoring','Responsive web experience'],contributions:['Created Figma UI/UX redesign work','Contributed Laravel enhancements and mobile responsiveness','Integrated and troubleshot field monitoring devices'],stack:['Laravel','PHP','Figma','IoT Integration'],image:'urustanilogo.png',imageAlt:'Urustani logo',urlNote:'The previous HTTP application address was unavailable during validation, so no public application button is shown.'},
{id:'consttrack',category:'academic',name:'ConstTRACK',organisation:'Universiti Putra Malaysia, in collaboration with Hilti',duration:'Academic project',role:'Student software engineer — contributed as part of a university project team.',description:'A full-stack construction asset management application designed to streamline asset requests, approval workflows, and asset allocation tracking.',features:['User role management','Asset request submission','Storeman approval workflows','Asset allocation tracking'],contributions:['Contributed to full-stack application development within the project team'],stack:['React','Node.js','Express.js','MongoDB','REST API'],placeholder:'CT',imageAlt:'ConstTRACK project placeholder; no verified screenshot is available'},
{id:'jomservis',category:'academic',name:'JomServis',organisation:'Universiti Putra Malaysia, in collaboration with Sime Darby Motors',duration:'Academic project',role:'Student software engineer — contributed as part of a university project team.',description:'A vehicle service booking web application supporting service centre appointments and technician home visits.',features:['Service centre appointment booking','Technician home-visit booking'],contributions:['Contributed to full-stack application development within the project team'],stack:['React','Node.js','Express.js','MongoDB'],placeholder:'JS',imageAlt:'JomServis project placeholder; no verified screenshot is available'},
{id:'smart-room',category:'academic',name:'Smart Room',organisation:'Universiti Putra Malaysia',duration:'Academic project',role:'Student software engineer — contributed to an IoT web application.',description:'A web-based IoT room monitoring application integrating Java-based backend functionality, database management, and MQTT communication.',features:['Web-based room monitoring','Database-backed data management','MQTT communication'],contributions:['Contributed to Java backend, database, and MQTT integration work'],stack:['Java EE','MySQL','MQTT'],placeholder:'SR',imageAlt:'Smart Room project placeholder; no verified screenshot is available'}];
const tech={'Programming Languages':['JavaScript','TypeScript','PHP','Java','Python','SQL'],'Frontend Development':['React','HTML5','CSS3','Tailwind CSS','Inertia.js','Laravel Blade'],'Backend Development':['Laravel','Node.js','Express.js','REST API'],'Database Management':['MySQL','PostgreSQL','MongoDB'],'Desktop and Mobile Development':['Electron','Flutter'],'DevOps and Infrastructure':['Git','GitHub','Docker','Linux','GitHub Actions','AWS'],'IoT and System Integration':['MQTT','LoRa','GSM','Serial Communication'],'Development and Design Tools':['Postman','Figma','Visual Studio Code']};
const icons={JavaScript:'javascript.svg',TypeScript:'code.svg',PHP:'php.svg',Java:'java.svg',Python:'python.svg',SQL:'database.svg',React:'react.svg',HTML5:'html5.svg',CSS3:'css3.svg','Tailwind CSS':'code.svg','Inertia.js':'code.svg','Laravel Blade':'code.svg',Laravel:'laravel.svg','Node.js':'nodejs.svg','Express.js':'express.svg','REST API':'api.svg',MySQL:'mysql.svg',PostgreSQL:'database.svg',MongoDB:'mongodb.svg',Electron:'electron.svg',Flutter:'flutter.svg',Git:'git.svg',GitHub:'github.svg',Docker:'infrastructure.svg',Linux:'infrastructure.svg','GitHub Actions':'infrastructure.svg',AWS:'amazonwebservices.svg',MQTT:'radio.svg',LoRa:'radio.svg',GSM:'radio.svg','Serial Communication':'radio.svg',Postman:'tool.svg',Figma:'figma.svg','Visual Studio Code':'tool.svg'};
const esc=v=>String(v).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const media=p=>p.category==='academic'?'':p.image?`<img src="${p.image}" alt="${esc(p.imageAlt)}" width="120" height="82" loading="lazy">`:`<span class="aa-project-placeholder" aria-hidden="true">${esc(p.placeholder)}</span>`;
const card=p=>`<article class="aa-project-card">${media(p)?`<div class="aa-project-preview">${media(p)}</div>`:''}<div class="aa-project-date">${esc(p.duration)}</div><h4>${esc(p.name)}</h4><p class="aa-project-org">${esc(p.organisation)}</p><p>${esc(p.description)}</p><div class="aa-badges">${p.stack.map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="aa-project-actions"><button type="button" class="aa-project-link is-details" data-project="${p.id}"><span>Details</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10m-4-4 4 4-4 4"/></svg></button>${p.url?`<a class="aa-project-link is-app" href="${p.url}" target="_blank" rel="noopener noreferrer"><span>Open app</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5H5v10h10v-3M11 5h4v4M9 11l6-6"/></svg></a>`:''}</div>${p.urlNote?`<small class="aa-link-note">${esc(p.urlNote)}</small>`:''}</article>`;
document.querySelector('#professional-projects').innerHTML=projects.filter(p=>p.category==='professional').map(card).join('');document.querySelector('#academic-projects').innerHTML=projects.filter(p=>p.category==='academic').map(card).join('');
document.querySelector('#tech-categories').innerHTML=Object.entries(tech).map(([cat,items])=>`<section class="aa-tech-group"><h3>${cat}</h3><div class="aa-tech-grid">${items.map(item=>`<div class="aa-tech-card"><img src="assets/tech/${icons[item]}" alt="" width="36" height="36" loading="lazy"><span>${item}</span></div>`).join('')}</div></section>`).join('');
const panel=document.querySelector('.home-tab-page'),nav=document.querySelector('.home-tab-nav'),links=[...nav.querySelectorAll('a[href^="#"]')];
const sectionTop=target=>target.getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop;
links.forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.hash);if(!target)return;e.preventDefault();panel.scrollTo({top:Math.max(0,sectionTop(target)-55),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'',link.hash);}));
const updateActive=()=>{let active=links[0];const marker=panel.getBoundingClientRect().top+90;links.forEach(link=>{const el=document.querySelector(link.hash);if(el&&el.getBoundingClientRect().top<=marker)active=link;});links.forEach(link=>{const on=link===active;link.classList.toggle('is-section-active',on);on?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current');});};panel.addEventListener('scroll',updateActive,{passive:true});updateActive();
nav.id='portfolio-navigation';const parent=nav.parentNode,next=nav.nextSibling,toggle=document.createElement('button'),backdrop=document.createElement('button');toggle.className='aa-nav-toggle';toggle.type='button';toggle.setAttribute('aria-controls',nav.id);toggle.innerHTML='<span></span><span></span><span></span>';backdrop.className='aa-nav-backdrop';backdrop.type='button';backdrop.setAttribute('aria-label','Close navigation');document.body.append(toggle,backdrop);const sync=()=>{if(matchMedia('(max-width: 767px)').matches){if(nav.parentNode!==document.body)document.body.append(nav);}else if(nav.parentNode!==parent)parent.insertBefore(nav,next);};const setNav=open=>{document.body.classList.toggle('aa-nav-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.setAttribute('aria-hidden',String(matchMedia('(max-width: 767px)').matches&&!open));};toggle.addEventListener('click',()=>setNav(!document.body.classList.contains('aa-nav-open')));backdrop.addEventListener('click',()=>setNav(false));nav.addEventListener('click',()=>setNav(false));addEventListener('resize',()=>{sync();setNav(false)});sync();setNav(false);
let lastFocus=null;const projectModal=document.querySelector('#project-modal'),modalContent=document.querySelector('#modal-content'),focusables=m=>[...m.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')];const openModal=(m,t)=>{lastFocus=t;m.hidden=false;document.body.classList.add('aa-modal-open');requestAnimationFrame(()=>m.classList.add('is-open'));m.querySelector('.aa-modal-dialog').focus();};const closeModal=m=>{m.classList.remove('is-open');setTimeout(()=>{m.hidden=true;document.body.classList.remove('aa-modal-open');lastFocus?.focus();},180);};
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-project]');if(trigger){const p=projects.find(x=>x.id===trigger.dataset.project);modalContent.innerHTML=`<div class="aa-modal-media">${media(p)}</div><p class="aa-modal-kicker">${esc(p.duration)}</p><h2 id="modal-title">${esc(p.name)}</h2><p class="aa-modal-org">${esc(p.organisation)}</p><p>${esc(p.description)}</p><h3>My role</h3><p>${esc(p.role)}</p><div class="aa-modal-columns"><div><h3>Project features</h3><ul>${p.features.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>My contributions</h3><ul>${p.contributions.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div><h3>Technology stack</h3><div class="aa-badges">${p.stack.map(x=>`<span>${esc(x)}</span>`).join('')}</div><h3>Available screenshots</h3><p>${p.image?'The existing approved logo or image is shown above. No additional public screenshots are included.':'No approved public screenshots are currently available.'}</p>${p.url?`<a class="aa-button" href="${p.url}" target="_blank" rel="noopener noreferrer">Open app ↗</a>`:(p.urlNote?`<p class="aa-link-note">${esc(p.urlNote)}</p>`:'')}`;openModal(projectModal,trigger);}if(e.target.closest('[data-modal-close]'))closeModal(projectModal);});
const certModal=document.querySelector('#certificate-modal');document.querySelector('[data-certificate-open]').addEventListener('click',e=>openModal(certModal,e.currentTarget));certModal.querySelectorAll('[data-certificate-close]').forEach(x=>x.addEventListener('click',()=>closeModal(certModal)));addEventListener('keydown',e=>{const open=document.querySelector('.aa-modal.is-open');if(e.key==='Escape'){if(open)closeModal(open);else if(document.body.classList.contains('aa-nav-open')){setNav(false);toggle.focus();}}if(e.key==='Tab'&&open){const items=focusables(open);if(!items.length)return;const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  'use strict';
  const host = document.querySelector('.homepage-main');
  if (!host) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'aa-space';
  canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width, height, stars = [], frame = 0, last = 0, time = 0;
  const pointer = { x: -1000, y: -1000 };
  function resize() {
    width = innerWidth;
    height = innerHeight;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.min(125, Math.round(width * height / 11000)) }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      z: .3 + Math.random() * .7, phase: Math.random() * Math.PI * 2
    }));
    draw(0);
  }
  function draw(dt) {
    time += dt;
    ctx.clearRect(0, 0, width, height);
    // Broad, curved light trails give the dark canvas depth.
    for (let i = 0; i < 7; i++) {
      const offset = Math.sin(time * .13 + i * .45) * 45;
      const gradient = ctx.createLinearGradient(0, height, width, 0);
      gradient.addColorStop(0, 'rgba(235,40,62,0)');
      gradient.addColorStop(.3, `rgba(235,40,62,${.13 - i * .012})`);
      gradient.addColorStop(.7, 'rgba(120,145,190,.08)');
      gradient.addColorStop(1, 'rgba(120,145,190,0)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = i === 0 ? 1.5 : .7;
      ctx.beginPath();
      ctx.moveTo(-100, height * .85 + i * 26 + offset);
      ctx.bezierCurveTo(width * .3, height * .1 + offset, width * .65, height * 1.15, width + 100, height * .15 + i * 24);
      ctx.stroke();
    }
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.y -= dt * (3 + s.z * 8);
      s.x += dt * Math.sin(s.phase) * 3;
      if (s.y < -5) s.y = height + 5;
      if (s.x < -5) s.x = width + 5;
      if (s.x > width + 5) s.x = -5;
      for (let j = i + 1; j < stars.length; j++) {
        const b = stars[j];
        const distance = Math.hypot(s.x - b.x, s.y - b.y);
        if (distance > 140) continue;
        ctx.strokeStyle = `rgba(135,151,179,${(1 - distance / 140) * .2})`;
        ctx.lineWidth = .6;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      const near = Math.hypot(s.x - pointer.x, s.y - pointer.y);
      if (!motion.matches && near < 190) {
        ctx.strokeStyle = `rgba(255,65,80,${(1 - near / 190) * .5})`;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
      }
      const glow = .4 + .3 * Math.sin(time * .7 + s.phase);
      ctx.fillStyle = i % 5 === 0 ? `rgba(255,75,95,${glow + .2})` : `rgba(199,213,237,${glow})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.z * 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }
  function tick(now) {
    frame = 0;
    if (document.hidden || motion.matches) return;
    if (now - last >= 32) {
      draw(last ? Math.min((now - last) / 1000, .05) : 0);
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function restart() {
    cancelAnimationFrame(frame);
    last = 0;
    draw(0);
    if (!motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }
  addEventListener('resize', resize);
  addEventListener('pointermove', e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { pointer.x = pointer.y = -1000; });
  document.addEventListener('visibilitychange', restart);
  motion.addEventListener('change', restart);
  resize();
  restart();

  if (false) {
  // Superseded navigation implementation retained only to preserve the restored animation block.
  const panel = document.querySelector('.home-tab-page');
  const shortcuts = [...document.querySelectorAll('.home-tab-link[href*="#"]')];
  if (panel && shortcuts.length) {
    const targets = shortcuts.map(link => {
      const id = link.hash.slice(1);
      return { link, section: document.getElementById(id) };
    }).filter(item => item.section);
    const sectionTop = item => item.section.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop;
    const titleOffset = 55;
    targets.forEach(item => {
      if (!item.link.getAttribute('href').startsWith('#')) return;
      item.link.addEventListener('click', event => {
        event.preventDefault();
        panel.scrollTo({ top: Math.max(0, sectionTop(item) - titleOffset), behavior: 'smooth' });
        history.replaceState(null, '', `#${item.section.id}`);
      });
    });
    const updateShortcut = () => {
      const top = panel.scrollTop + titleOffset + 20;
      const ordered = [...targets].sort((a, b) => sectionTop(a) - sectionTop(b));
      let active = ordered[0];
      for (const item of ordered) if (sectionTop(item) <= top) active = item;
      if (panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 5) active = ordered[ordered.length - 1];
      shortcuts.forEach(link => {
        link.classList.remove('w--current');
        link.removeAttribute('aria-current');
        link.classList.toggle('is-section-active', active && link === active.link);
      });
    };
    panel.addEventListener('scroll', updateShortcut, { passive: true });
    const initial = targets.find(item => item.section.id === location.hash.slice(1));
    if (initial) requestAnimationFrame(() => panel.scrollTo({ top: Math.max(0, sectionTop(initial) - titleOffset) }));
    updateShortcut();
  }

  // Compact navigation drawer for phone-sized screens.
  const nav = document.querySelector('.home-tab-nav');
  if (nav) {
    nav.id = 'portfolio-navigation';
    const navParent = nav.parentNode;
    const navNextSibling = nav.nextSibling;
    const syncNavPlacement = () => {
      if (matchMedia('(max-width: 767px)').matches) {
        if (nav.parentNode !== document.body) document.body.append(nav);
      } else if (nav.parentNode !== navParent) {
        navParent.insertBefore(nav, navNextSibling);
      }
    };
    const navFooter = document.createElement('p');
    navFooter.className = 'aa-nav-footer';
    // navFooter.textContent = 'Explore portfolio';
    nav.append(navFooter);
    const toggle = document.createElement('button');
    toggle.className = 'aa-nav-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Open navigation');
    toggle.setAttribute('aria-controls', nav.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    const backdrop = document.createElement('button');
    backdrop.className = 'aa-nav-backdrop';
    backdrop.type = 'button';
    backdrop.setAttribute('aria-label', 'Close navigation');
    document.body.append(toggle, backdrop);
    const setOpen = open => {
      const mobile = matchMedia('(max-width: 767px)').matches;
      document.body.classList.toggle('aa-nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.setAttribute('aria-hidden', String(mobile && !open));
      if (mobile) nav.style.setProperty('transform', open ? 'translateX(0)' : 'translateX(-105%)', 'important');
      else nav.style.removeProperty('transform');
    };
    toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('aa-nav-open')));
    backdrop.addEventListener('click', () => setOpen(false));
    nav.addEventListener('click', event => {
      const link = event.target.closest('.home-tab-link');
      if (link && matchMedia('(max-width: 767px)').matches) {
        const target = document.querySelector(link.hash);
        setOpen(false);
        if (target && panel) {
          setTimeout(() => {
            const top = target.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop;
            panel.scrollTo({ top: Math.max(0, top - 55), behavior: 'smooth' });
          }, 60);
        }
      }
    });
    addEventListener('keydown', event => {
      if (event.key === 'Escape' && document.body.classList.contains('aa-nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    addEventListener('resize', () => {
      syncNavPlacement();
      if (!matchMedia('(max-width: 767px)').matches) setOpen(false);
    });
    syncNavPlacement();
    setOpen(false);
  }
  }
})();
