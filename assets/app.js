(() => {
  const $ = s => document.querySelector(s) || document.createElement('div'), $$ = s => [...document.querySelectorAll(s)];
  const MP_FILES = {"home": "index.html", "stay": "stay.html", "room": "room.html", "restaurant": "restaurant.html", "events": "events.html", "eventitem": "event.html", "tour": "tour.html", "leisure": "leisure.html", "offers": "offers.html", "certificate": "certificate.html", "contacts": "contacts.html", "gallery": "gallery.html", "booking": "booking.html", "newyear": "newyear.html", "payment": "payment.html", "privacy": "privacy.html"};
  const HERE = document.body.dataset.page;
  function pageOf(full){ const h = full.split('?')[0]; if (h.startsWith('room-')) return 'room'; if (h==='booking' || h.startsWith('booking-')) return 'booking'; if (h.startsWith('tour-')) return 'tour'; if (h.startsWith('event-')) return 'eventitem'; if (MP_FILES[h]) return h; if (h.includes('-') && MP_FILES[h.split('-')[0]]) return h.split('-')[0]; return null; }
  function mpHref(full){ const p = pageOf(full); if (!p || p === HERE) return null; return MP_FILES[p] + (full === p ? '' : '#' + full); }
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-dlg') || e.defaultPrevented || e.metaKey || e.ctrlKey) return; const u = mpHref(a.getAttribute('href').slice(1)); if (u) { e.preventDefault(); location.href = u; } }, true);
  const ROOMS = [
    {id:'econom', bn:62689, type:'hotel', name:'Эконом', img:'rooms-15', gal:['rooms-15','rooms-13','house-12','rooms-11','index-11'], meta:'Отель · до [N] гостей', text:'Простой уютный номер для короткой поездки: всё нужное для сна и отдыха после прогулки по лесу.', amen:['Светонепроницаемые шторы, москитная сетка','Холодильник','Тапочки, косметика, фен'], pets:'нет'},
    {id:'econom-plus', bn:62690, type:'hotel', name:'Эконом+', img:'rooms-13', gal:['rooms-13','rooms-15','house-12','rooms-11','index-11'], meta:'Отель · до [N] гостей', text:'Чуть просторнее эконома. [Описание отличий уточнить у клиента].', amen:['Светонепроницаемые шторы, москитная сетка','Холодильник','Тапочки, косметика, фен'], pets:'нет'},
    {id:'standard', bn:62691, type:'hotel', name:'Стандарт', img:'rooms-02', gal:['rooms-02','rooms-12','house-12','rooms-11','index-24'], meta:'Отель · до [N] гостей', text:'Классический номер для пары или семьи с ребёнком.', amen:['Светонепроницаемые шторы, москитная сетка','Холодильник','Тапочки, косметика, фен'], pets:'нет'},
    {id:'comfort', bn:62692, type:'hotel', name:'Комфорт с террасой', img:'index-17', gal:['index-17','house-04','index-05','rooms-11','index-11'], meta:'Отель · своя терраса', text:'Номер с выходом на собственную террасу: утренний кофе среди сосен. Этот номер клуб дарит молодожёнам.', amen:['Своя терраса','Светонепроницаемые шторы, москитная сетка','Холодильник','Тапочки, косметика, фен'], pets:'нет'},
    {id:'apartments', bn:62693, type:'hotel', name:'Апартаменты', img:'rooms-16', gal:['rooms-16','rooms-12','rooms-17','house-12','rooms-11'], meta:'Отель · обеденный стол, гардероб', text:'Самый просторный номер отеля для долгого отдыха: гардероб, халаты, обеденный стол и чайник.', amen:['Гардероб и халаты','Обеденный стол, приборы, чайник','Холодильник','Светонепроницаемые шторы, москитная сетка','Тапочки, косметика, фен'], pets:'нет'},
    {id:'cottage', bn:474162, type:'cottage', name:'Коттедж «Лесная деревня»', img:'index-06', gal:['index-06','house-09','house-10','house-11','house-12'], meta:'5 коттеджей · до 4 гостей · с питомцем', text:'Отдельный домик в сосновом бору с кухней-гостиной, спальней и открытой верандой. До ресторана несколько шагов.', amen:['Кухня-гостиная: холодильник, посуда, чайник, ТВ','Спальня с большой двуспальной кроватью','Санузел с душевой, халат, тапочки, фен','Гардероб','Открытая веранда с зоной отдыха','Москитная сетка'], pets:'можно'}
  ];
  const FUN = [
    {name:'Квадроциклы к Талькову камню', meta:'3 часа · 19 км · от 15 000 ₽', img:'about-us-08', href:'#tour-talkov'},
    {name:'Финская сауна', meta:'До 10 человек · 1 000 ₽ / час', img:'uslugi-10', href:'#leisure-sauna'},
    {name:'Ресторан «Лесной»', meta:'Уральская кухня · каминный зал', img:'restoran-05', href:'#restaurant'},
    {name:'Прокат велосипедов', meta:'От 250 ₽ / час', img:'uslugi-12', href:'#leisure-rent'},
    {name:'Детская площадка', meta:'Батут · детское меню', img:'restoran-14', href:'#leisure-kids'}
  ];
  const VENUES = [
    {id:'banquet', name:'Банкетный зал', badge:'до 80 гостей', meta:'140 м² · 2 этаж ресторана · балкон · 2 000 ₽ / час', img:'uslugi-17'},
    {id:'restaurant', name:'Ресторан: основной и каминный залы', badge:'25 + 15 гостей', meta:'1 этаж · летом терраса с видом на пруд', img:'index-14'},
    {id:'conference', name:'Конференц-зал в отеле', badge:'49 м²', meta:'Выход на террасу · 1 000 ₽ / час · проектор 1 500 ₽ / день', img:'uslugi-22'}
  ];
  const img = (n, alt, lazy=true) => `<img src="img/${n}.jpg" alt="${alt}"${lazy?' loading="lazy"':''}>`;
  const roomCard = r => `<a class="card" href="#room-${r.id}"><div class="ph">${img(r.img, r.name)}<span class="badge">${r.type==='cottage'?'Коттедж':'Отель'}</span></div><h3>${r.name}</h3><p class="meta">от [цена] ₽ · ${r.meta}</p></a>`;
  const funCard = f => `<a class="card" href="${f.href}"><div class="ph">${img(f.img, f.name)}</div><h3>${f.name}</h3><p class="meta">${f.meta}</p></a>`;
  const venueCard = v => `<a class="card wide" href="#event-${v.id}"><div class="ph">${img(v.img, v.name)}<span class="badge">${v.badge}</span></div><h3>${v.name}</h3><p class="meta">${v.meta}</p></a>`;
  const homeOrder = ['cottage','comfort','apartments','standard','econom'];
  $('#homeRooms').innerHTML = homeOrder.map(id => roomCard(ROOMS.find(r => r.id === id))).join('');
  $('#homeFun').innerHTML = FUN.map(funCard).join('');
  $('#homeVenues').innerHTML = VENUES.map(venueCard).join('');
  $('#eventVenues').innerHTML = VENUES.map(venueCard).join('');
  function renderStay(f){ $('#stayGrid').innerHTML = ROOMS.filter(r => f==='all' || r.type===f).map(roomCard).join(''); $$('[data-filter]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.filter===f))); }
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => renderStay(b.dataset.filter)));
  renderStay('all');

  function fillRoom(id){
    const r = ROOMS.find(x => x.id === id) || ROOMS[5];
    $('#r-title').textContent = r.name; $('#r-crumb').textContent = r.name;
    $('#r-facts').innerHTML = r.meta.split(' · ').map(f => `<span class="tag">${f}</span>`).join('');
    $('#r-gal').innerHTML = r.gal.map((g,i) => `<div>${img(g, r.name + ' — фото ' + (i+1), i>0)}</div>`).join('');
    $('#r-text').textContent = r.text;
    $('#r-amen').innerHTML = r.amen.map(a => `<li>${a}</li>`).join('');
    $('#r-pets').textContent = r.pets;
    curRoom = r.id; $('#rm-t').value = r.type; $('#rmGo').textContent = r.type === 'cottage' ? 'Проверить свободные коттеджи' : 'Проверить наличие'; refreshTrig('rm');
    $('#r-more').innerHTML = ROOMS.filter(x => x.id !== r.id).slice(0,5).map(roomCard).join('');
  }

  /* ===== поиск: где жить, даты, гости ===== */
  const MON = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  const MONs = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
  const WD = ['вс','пн','вт','ср','чт','пт','сб'];
  const iso = d => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  const parse = v => { if (!v) return null; const [y,m,d] = v.split('-').map(Number); return new Date(y, m-1, d); };
  const TODAY = (() => { const t = new Date(); t.setHours(0,0,0,0); return t; })();
  const human = v => { const d = parse(v); return d ? d.getDate() + ' ' + MONs[d.getMonth()] + ', ' + WD[d.getDay()] : 'Выберите дату'; };
  const plural = (n, a, b, c) => n%10===1&&n%100!==11 ? a : (n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)) ? b : c;
  const KEYS = ['hs','bk','rm','dl'];
  let bkRoom = null, curRoom = null, dlRoom = null;
  const newG = () => ({ad:2, ch:0, ages:[], pet:false, petType:'Собака'});
  const cloneG = g => ({...g, ages:[...g.ages]});
  const G = {hs:newG(), bk:newG(), rm:newG(), dl:newG()};
  const guests = {hs:2, bk:2, rm:2, dl:2};
  const gWord = n => n + ' ' + plural(n,'гость','гостя','гостей');
  const guestText = k => { const g = G[k]; let t = g.ad + ' ' + plural(g.ad,'взрослый','взрослых','взрослых'); if (g.ch) t += ', ' + g.ch + ' ' + plural(g.ch,'ребёнок','ребёнка','детей'); if (g.pet) t += ', ' + g.petType.toLowerCase(); return t; };
  const WHERE = [
    {v:'any', t:'Отель или коттедж', d:'Покажем все свободные варианты', img:'index-09'},
    {v:'hotel', t:'Номер в отеле', d:'21 номер · 5 категорий · кухня на этаже', img:'rooms-12'},
    {v:'cottage', t:'Коттедж «Лесная деревня»', d:'До 4 гостей · веранда · можно с питомцем', img:'index-06'}
  ];
  const calView = {hs:null, bk:null, rm:null, dl:null};
  function refreshTrig(k){
    const set = (id, t) => { const e = $('#'+k+id); if (e) e.textContent = t; };
    const sel = $('#'+k+'-t'); const w = WHERE.find(x => x.v === (sel && sel.value)) || WHERE[0];
    set('-tv', w.t); set('-inv', human($('#'+k+'-in').value)); set('-outv', human($('#'+k+'-out').value)); set('-gv', guestText(k));
    guests[k] = G[k].ad + G[k].ch;
    if (k === 'bk') bkSummary(); if (k === 'dl') dlRefresh();
  }
  function setGuests(k){ refreshTrig(k); }
  function fire(el){ el.dispatchEvent(new Event('change', {bubbles:true})); }
  function closePops(except){ KEYS.forEach(k => { const p = $('#'+k+'-pop'); if (p && p !== except){ p.hidden = true; p.removeAttribute('data-kind'); } }); $$('.f-trig').forEach(b => { if (!except || !except.parentElement.contains(b)) b.setAttribute('aria-expanded','false'); }); }
  function renderWhere(k, pop){
    const cur = $('#'+k+'-t').value;
    pop.innerHTML = `<div class="pop-h">Где жить</div><div class="wopts" role="listbox" aria-label="Тип размещения">${WHERE.map(w => `<button type="button" role="option" class="wopt" data-wv="${w.v}" aria-selected="${w.v===cur}">${img(w.img,'')}<span><b>${w.t}</b><small>${w.d}</small></span><i aria-hidden="true"></i></button>`).join('')}</div>`;
    pop.querySelectorAll('[data-wv]').forEach(b => b.addEventListener('click', () => { const sel = $('#'+k+'-t'); sel.value = b.dataset.wv; fire(sel); refreshTrig(k); closePops(); }));
  }
  function monthHtml(k, y, m){
    const first = new Date(y, m, 1), start = (first.getDay() + 6) % 7, days = new Date(y, m+1, 0).getDate();
    const a = parse($('#'+k+'-in').value), b = parse($('#'+k+'-out').value);
    let cells = '';
    for (let i = 0; i < start; i++) cells += '<span></span>';
    for (let d = 1; d <= days; d++){
      const dt = new Date(y, m, d), past = dt < TODAY;
      const isA = a && +dt === +a, isB = b && +dt === +b, inR = a && b && dt > a && dt < b;
      const col = (start + d - 1) % 7, edgeL = col === 0 || d === 1, edgeR = col === 6 || d === days;
      const ra = isA && b && !(edgeR), rb = isB && a && !(edgeL);
      cells += `<button type="button" class="cd${isA?' a':''}${isB?' b':''}${inR?' r':''}${ra?' ra':''}${rb?' rb':''}${inR&&edgeL?' l':''}${inR&&edgeR?' e':''}${+dt===+TODAY?' t':''}" data-day="${iso(dt)}"${past?' disabled':''} aria-label="${d} ${MONs[m]} ${y}"${isA||isB?' aria-pressed="true"':''}><span>${d}</span></button>`;
    }
    return `<div class="mon"><div class="mon-t">${MON[m]} ${y}</div><div class="wds"><span>пн</span><span>вт</span><span>ср</span><span>чт</span><span>пт</span><span>сб</span><span>вс</span></div><div class="days">${cells}</div></div>`;
  }
  function renderDates(k, pop){
    const v = calView[k] || (() => { const a = parse($('#'+k+'-in').value) || TODAY; return new Date(a.getFullYear(), a.getMonth(), 1); })();
    calView[k] = v;
    const n2 = new Date(v.getFullYear(), v.getMonth()+1, 1);
    const a = parse($('#'+k+'-in').value), b = parse($('#'+k+'-out').value);
    const nights = a && b ? Math.round((b - a) / 864e5) : 0;
    const canPrev = v > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);
    pop.innerHTML = `<div class="cal-nav"><button type="button" class="cal-arr" data-cal="-1" aria-label="Предыдущий месяц"${canPrev?'':' disabled'}>‹</button><div class="cal-sum">${a ? human(iso(a)) : 'Заезд'} — ${b ? human(iso(b)) : 'выезд'}${nights ? ` · <b>${nights} ${plural(nights,'ночь','ночи','ночей')}</b>` : ''}</div><button type="button" class="cal-arr" data-cal="1" aria-label="Следующий месяц">›</button></div><div class="mons">${monthHtml(k, v.getFullYear(), v.getMonth())}${monthHtml(k, n2.getFullYear(), n2.getMonth())}</div><div class="pop-f"><span class="muted" style="font-size:12px">${!a ? 'Выберите дату заезда' : !b ? 'Теперь выберите дату выезда' : 'Даты выбраны. Нажмите на день, чтобы выбрать заново'}</span><div style="display:flex;gap:8px"><button type="button" class="btn btn-line btn-sm" data-cal-reset>Сбросить</button><button type="button" class="btn btn-dark btn-sm" data-cal-done${a && b ? '' : ' disabled'}>Готово</button></div></div>`;
    pop.querySelectorAll('[data-cal]').forEach(x => x.addEventListener('click', () => { calView[k] = new Date(v.getFullYear(), v.getMonth() + (+x.dataset.cal), 1); renderDates(k, pop); }));
    pop.querySelectorAll('[data-day]').forEach(x => x.addEventListener('click', () => {
      const d = x.dataset.day, inEl = $('#'+k+'-in'), outEl = $('#'+k+'-out');
      if (!inEl.value || outEl.value || d <= inEl.value) { inEl.value = d; outEl.value = ''; }
      else { outEl.value = d; }
      fire(inEl); fire(outEl); refreshTrig(k); renderDates(k, pop);
    }));
    pop.querySelector('[data-cal-reset]').addEventListener('click', () => { $('#'+k+'-in').value = ''; $('#'+k+'-out').value = ''; refreshTrig(k); renderDates(k, pop); });
    pop.querySelector('[data-cal-done]').addEventListener('click', () => closePops());
  }
  function renderGuests(k, pop){
    const g = G[k], where = $('#'+k+'-t').value;
    const row = (key, t, sub, min, max) => `<div class="grow"><div><b>${t}</b><small>${sub}</small></div><div class="cnt"><button type="button" data-gc="${key}" data-d="-1" aria-label="${t}: меньше"${g[key]<=min?' disabled':''}>−</button><span class="num">${g[key]}</span><button type="button" data-gc="${key}" data-d="1" aria-label="${t}: больше"${g[key]>=max?' disabled':''}>+</button></div></div>`;
    pop.innerHTML = `<div class="pop-h">Гости</div>${row('ad','Взрослые','от 14 лет',1,8)}${row('ch','Дети','до 14 лет',0,6)}${g.ch ? `<div class="ages">${g.ages.map((a,i) => `<label><span>Возраст ребёнка ${i+1}</span><select data-age="${i}">${Array.from({length:14}, (_,y) => `<option value="${y}"${y===a?' selected':''}>${y===0 ? 'до 1 года' : y + ' ' + plural(y,'год','года','лет')}</option>`).join('')}</select></label>`).join('')}</div>` : ''}<div class="grow"><div><b>С питомцем</b><small>Только в коттеджах «Лесная деревня»</small></div><button type="button" class="sw" role="switch" aria-checked="${g.pet}" data-pet aria-label="С питомцем"><span></span></button></div>${g.pet ? `<div class="pets">${['Собака','Кошка','Другое'].map(t => `<button type="button" class="chip" data-pt="${t}" aria-pressed="${g.petType===t}">${t}</button>`).join('')}</div>${where!=='cottage' ? `<div class="pet-note">С питомцем можно жить только в коттедже. <button type="button" data-tocottage>Выбрать коттедж</button></div>` : ''}` : ''}<div class="pop-f"><span class="muted" style="font-size:12px">${guestText(k)}</span><button type="button" class="btn btn-dark btn-sm" data-g-done>Готово</button></div>`;
    pop.querySelectorAll('[data-gc]').forEach(b => b.addEventListener('click', () => { const key = b.dataset.gc; g[key] = Math.max(key==='ad'?1:0, Math.min(key==='ad'?8:6, g[key] + (+b.dataset.d))); while (g.ages.length < g.ch) g.ages.push(7); g.ages.length = g.ch; setGuests(k); renderGuests(k, pop); }));
    pop.querySelectorAll('[data-age]').forEach(x => x.addEventListener('change', () => { g.ages[+x.dataset.age] = +x.value; setGuests(k); }));
    pop.querySelector('[data-pet]').addEventListener('click', () => { g.pet = !g.pet; setGuests(k); renderGuests(k, pop); });
    pop.querySelectorAll('[data-pt]').forEach(b => b.addEventListener('click', () => { g.petType = b.dataset.pt; setGuests(k); renderGuests(k, pop); }));
    const tc = pop.querySelector('[data-tocottage]'); if (tc) tc.addEventListener('click', () => { if (k === 'rm') { closePops(); location.hash = 'room-cottage'; return; } const sel = $('#'+k+'-t'); sel.value = 'cottage'; fire(sel); refreshTrig(k); renderGuests(k, pop); });
    pop.querySelector('[data-g-done]').addEventListener('click', () => closePops());
  }
  ['hs','bk','rm'].filter(k => document.getElementById(k+'-pop')).forEach(k => {
    const form = $('#'+k+'-pop').closest('form'), pop = $('#'+k+'-pop');
    form.querySelectorAll('.f-trig').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      const kind = btn.dataset.pop, open = !pop.hidden && pop.dataset.kind === kind;
      closePops(pop);
      form.querySelectorAll('.f-trig').forEach(b => b.setAttribute('aria-expanded','false'));
      if (open) { pop.hidden = true; pop.removeAttribute('data-kind'); return; }
      pop.dataset.kind = kind; pop.setAttribute('aria-label', btn.querySelector('.lab').textContent); pop.hidden = false; btn.setAttribute('aria-expanded','true');
      if (kind==='where') renderWhere(k, pop); else if (kind==='dates') { calView[k] = null; renderDates(k, pop); } else renderGuests(k, pop);
    }));
    pop.addEventListener('click', e => e.stopPropagation());
    refreshTrig(k);
  });
  document.addEventListener('click', () => closePops());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePops(); });
  window.addEventListener('hashchange', () => closePops());

  /* booking: модуль Bnovo в iframe */
  const BN = {base:'https://reservationsteps.ru/rooms/index/88de836c-df4f-4dc4-aa08-c24c38dc2bda', hotel:[62689,62690,62691,62692,62693], cottage:[474162]};
  function nightsOf(k){ const a = parse($('#'+k+'-in').value), b = parse($('#'+k+'-out').value); const n = a && b ? Math.round((b - a) / 864e5) : 0; return n > 0 ? n : 0; }
  function nights(){ return nightsOf('bk'); }
  function fmt(d){ if (!d) return '—'; const p = d.split('-'); return p[2] + '.' + p[1]; }
  const dmy = v => v.split('-').reverse().join('-');
  const PET = {Собака:'dog', Кошка:'cat', Другое:'other'}, PET_R = {dog:'Собака', cat:'Кошка', other:'Другое'};
  const roomOf = k => k === 'rm' ? curRoom : k === 'bk' ? bkRoom : k === 'dl' ? dlRoom : null;
  // адрес страницы бронирования с параметрами
  function siteHash(k){
    const g = G[k], p = new URLSearchParams(), a = $('#'+k+'-in').value, b = $('#'+k+'-out').value;
    if (a && b) { p.set('in', a); p.set('out', b); }
    p.set('adults', g.ad);
    if (g.ch) p.set('children', g.ages.join(','));
    const room = roomOf(k), t = $('#'+k+'-t') ? $('#'+k+'-t').value : 'any';
    if (room) p.set('room', room); else if (t !== 'any') p.set('type', t);
    if (g.pet) p.set('pet', PET[g.petType] || 'other');
    return 'booking?' + p.toString().replace(/%2C/g, ',');
  }
  function goHash(h){ const u = mpHref(h); if (u) { location.href = u; return; } if (location.hash === '#' + h) route(); else location.hash = h; }
  function applyBkParams(qs){
    if (!qs) return;
    const p = new URLSearchParams(qs), okD = v => /^\d{4}-\d\d-\d\d$/.test(v || '');
    if (okD(p.get('in')) && okD(p.get('out')) && p.get('out') > p.get('in')) { $('#bk-in').value = p.get('in'); $('#bk-out').value = p.get('out'); }
    if (p.has('adults')) G.bk.ad = Math.min(8, Math.max(1, parseInt(p.get('adults')) || 2));
    if (p.has('children') || p.has('adults')) { const ages = (p.get('children') || '').split(',').filter(x => x.trim() !== '').map(x => Math.min(13, Math.max(0, parseInt(x) || 0))).slice(0, 6); G.bk.ages = ages; G.bk.ch = ages.length; }
    G.bk.pet = p.has('pet'); if (G.bk.pet) G.bk.petType = PET_R[p.get('pet')] || 'Другое';
    const r = ROOMS.find(x => x.id === p.get('room'));
    bkRoom = r ? r.id : null;
    const t = p.get('type');
    $('#bk-t').value = r ? r.type : (t === 'hotel' || t === 'cottage') ? t : 'any';
  }
  function bnRooms(){
    const r = bkRoom && ROOMS.find(x => x.id === bkRoom);
    if (r) return [r.bn];
    const t = G.bk.pet ? 'cottage' : $('#bk-t').value;
    return t === 'any' ? [] : BN[t];
  }
  function bnUrl(){
    const q = new URLSearchParams({lang:'ru', scroll_to_rooms:'0', disable_block_scrolls:'0', insidePopup:'0', pd:'vlesu.club'});
    const a = $('#bk-in').value, b = $('#bk-out').value;
    if (a && b) { q.set('dfrom', dmy(a)); q.set('dto', dmy(b)); }
    q.set('adults', G.bk.ad);
    if (G.bk.ch) q.set('children', JSON.stringify(G.bk.ages));
    const rooms = bnRooms(); if (rooms.length) q.set('onlyrooms', rooms.join(','));
    return BN.base + '?' + q.toString();
  }
  function whatText(){
    const r = bkRoom && ROOMS.find(x => x.id === bkRoom), t = $('#bk-t').value;
    return r ? r.name : G.bk.pet ? 'Коттеджи' : t === 'hotel' ? 'Номера в отеле' : t === 'cottage' ? 'Коттеджи' : 'Все варианты';
  }
  function bkSummary(){
    if (!$('#bs-dates')) return;
    const n = nights();
    $('#bs-dates').textContent = fmt($('#bk-in').value) + ' — ' + fmt($('#bk-out').value);
    $('#bs-n').textContent = n || '—';
    $('#bs-g').textContent = guestText('bk');
    $('#bs-what').textContent = whatText();
  }
  function renderBooking(){
    refreshTrig('bk');
    const url = bnUrl(), fr = $('#bnFrame');
    if (fr.dataset.src !== url) { fr.dataset.src = url; $('#bnLoad').classList.remove('off'); fr.src = url; }
    $('#bnOpen').href = url; $('#bnFbGo').href = url; $('#bnUrl').textContent = url;
    const r = bkRoom && ROOMS.find(x => x.id === bkRoom), t = $('#bk-t').value, ch = [];
    if (r) ch.push(['room', r.name]); else if (t !== 'any') ch.push(['type', t === 'hotel' ? 'Только номера в отеле' : 'Только коттеджи']);
    if (G.bk.pet) ch.push(['pet', 'С питомцем: ' + G.bk.petType.toLowerCase()]);
    let html = ch.length ? '<span class="muted">Показываем:</span>' + ch.map(([k,l]) => `<button type="button" class="chip on" data-unf="${k}" aria-label="Убрать фильтр: ${l}">${l}<b aria-hidden="true">×</b></button>`).join('') : '<span class="muted">Показываем все номера отеля и коттеджи</span>';
    if (G.bk.pet && r && r.type === 'hotel') html += '<span class="bk-warn">В номерах отеля нельзя с питомцем — выберите коттедж</span>';
    else if (G.bk.pet && t !== 'cottage') html += '<span class="muted">С питомцем можно только в коттеджах — показываем их</span>';
    $('#bkFilter').innerHTML = html;
    $('#bnShare').value = 'https://vlesu.club/' + siteHash('bk').replace('booking?', 'booking/?');
    bkSummary();
  }
  $('#bkFilter').addEventListener('click', e => { const b = e.target.closest('[data-unf]'); if (!b) return; const k = b.dataset.unf; if (k === 'room') bkRoom = null; if (k === 'type') $('#bk-t').value = 'any'; if (k === 'pet') G.bk.pet = false; goHash(siteHash('bk')); });
  $('#bk-t').addEventListener('change', () => { bkRoom = null; });
  document.addEventListener('securitypolicyviolation', e => { if (/reservationsteps|bnovo/.test(e.blockedURI || '') || (e.violatedDirective || '').startsWith('frame-src')) { $('.bn-frame').classList.add('blocked'); $('#bnFb').hidden = false; $('#bnLoad').classList.add('off'); } });
  $('#bnFrame').addEventListener('load', () => { if ($('#bnFrame').src) $('#bnLoad').classList.add('off'); });
  window.addEventListener('message', e => {
    if (!/reservationsteps\.ru|bnovo\.ru/.test(e.origin || '')) return;
    let d = e.data;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (_) { const m = d.match(/height\D{0,4}(\d{3,5})/i); d = m ? {height:+m[1]} : null; } }
    const h = d && +(d.height || d.frameHeight || d.iframeHeight || (d.data && d.data.height) || 0);
    if (h > 400 && h < 20000) $('#bnFrame').style.height = Math.ceil(h) + 'px';
  });
  $('#bnCopy').addEventListener('click', async () => { const i = $('#bnShare'); try { await navigator.clipboard.writeText(i.value); } catch (_) { i.select(); try { document.execCommand('copy'); } catch (__) {} } $('#bnCopy').textContent = 'Готово'; setTimeout(() => $('#bnCopy').textContent = 'Копировать', 1600); });
  $('#bkSearch').addEventListener('submit', e => { e.preventDefault(); closePops(); goHash(siteHash('bk')); });
  $('#heroSearch').addEventListener('submit', e => { e.preventDefault(); closePops(); goHash(siteHash('hs')); });
  $('#rmSearch').addEventListener('submit', e => { e.preventDefault(); closePops(); goHash(siteHash('rm')); });

  /* диалог «Выбрать даты» */
  const dlg = $('#bkDlg'); let dlgBack = null;
  function dlRefresh(){
    if (!dlg || dlg.hidden) return;
    const n = nightsOf('dl');
    $('#dlGo').textContent = n ? `Показать цены · ${n} ${plural(n,'ночь','ночи','ночей')}` : 'Показать цены и наличие';
    $('#dlGo').disabled = !n;
  }
  function dlWhat(){
    const r = dlRoom && ROOMS.find(x => x.id === dlRoom), t = $('#dl-t').value;
    $('#dlWhat').innerHTML = r
      ? `<div class="dlg-room">${img(r.img, '')}<div><b>${r.name}</b><button type="button" data-dlclear>Смотреть все варианты</button></div></div>`
      : `<div class="pop-h" style="margin-bottom:8px">Где жить</div><div class="dl-types" role="radiogroup" aria-label="Тип размещения">${[['any','Всё'],['hotel','Отель'],['cottage','Коттедж']].map(([v,l]) => `<button type="button" class="chip" role="radio" data-dlt="${v}" aria-checked="${v===t}" aria-pressed="${v===t}">${l}</button>`).join('')}</div>`;
    const c = $('#dlWhat [data-dlclear]'); if (c) c.addEventListener('click', () => { dlRoom = null; $('#dl-t').value = 'any'; dlWhat(); renderGuests('dl', $('#dl-g')); });
    $$('#dlWhat [data-dlt]').forEach(b => b.addEventListener('click', () => { $('#dl-t').value = b.dataset.dlt; dlWhat(); renderGuests('dl', $('#dl-g')); }));
  }
  function openDlg(roomId, from){
    dlgBack = from || document.activeElement;
    const r = ROOMS.find(x => x.id === roomId);
    dlRoom = r ? r.id : null;
    $('#dl-t').value = r ? r.type : 'any';
    $('#dl-in').value = $('#bk-in').value || $('#hs-in').value || $('#dl-in').defaultValue; $('#dl-out').value = $('#bk-out').value || $('#hs-out').value || $('#dl-out').defaultValue;
    G.dl = cloneG(G.bk);
    dlg.hidden = false; document.body.style.overflow = 'hidden';
    calView.dl = null; renderDates('dl', $('#dl-cal')); renderGuests('dl', $('#dl-g')); dlWhat(); dlRefresh();
    $('#dlgX').focus();
  }
  function closeDlg(){ if (dlg.hidden) return; dlg.hidden = true; document.body.style.overflow = ''; if (dlgBack && dlgBack.focus) dlgBack.focus(); }
  document.addEventListener('click', e => { const a = e.target.closest('[data-dlg]'); if (!a) return; e.preventDefault(); openDlg(a.dataset.dlg, a); });
  $('#dlgX').addEventListener('click', closeDlg);
  dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
  dlg.querySelector('.dlg-box').addEventListener('click', e => e.stopPropagation());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDlg(); });
  $('#dlGo').addEventListener('click', () => { const h = siteHash('dl'); closeDlg(); goHash(h); });
  window.addEventListener('hashchange', closeDlg);

  /* аккордеон: анимация и одно открытое */
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  function animDet(d, open){
    const s = d.querySelector('summary'); if (!s) return;
    if (d._a) { d._a.cancel(); d._a = null; }
    const from = d.offsetHeight;
    if (open) d.open = true;
    const to = open ? d.scrollHeight : s.offsetHeight;
    d.classList.toggle('closing', !open);
    if (RM.matches || from === to) { if (!open) d.open = false; d.classList.remove('closing'); return; }
    d.style.overflow = 'hidden';
    d._a = d.animate([{height: from + 'px'}, {height: to + 'px'}], {duration: open ? 360 : 280, easing: 'cubic-bezier(.2,.7,.2,1)'});
    d._a.onfinish = () => { if (!open) d.open = false; d.style.overflow = ''; d.classList.remove('closing'); d._a = null; };
  }
  document.addEventListener('click', e => {
    const s = e.target.closest('.faq summary'); if (!s) return;
    e.preventDefault();
    const d = s.parentElement, willOpen = !d.open || d.classList.contains('closing');
    if (willOpen) d.parentElement.querySelectorAll(':scope > details[open]').forEach(o => { if (o !== d && !o.classList.contains('closing')) animDet(o, false); });
    animDet(d, willOpen);
  });
  /* forms */
  document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); f.hidden = true; const d = f.parentElement.querySelector('.done'); if (d) d.classList.add('on'); });
  /* плашка о cookies и персональных данных: показываем, пока не приняли */
  let ckOk = false; try { ckOk = localStorage.getItem('les-cookies') === '1'; } catch (e) {}
  if (!ckOk) {
    const ck = document.createElement('section');
    ck.className = 'ck'; ck.setAttribute('aria-label', 'Cookies и персональные данные');
    ck.innerHTML = '<p>Сайт использует cookies и обрабатывает персональные данные, чтобы работать корректно и вести статистику посещений. Нажимая «Принять», вы соглашаетесь с <a href="privacy.html">политикой конфиденциальности</a>.</p><button class="btn btn-accent" type="button">Принять</button>';
    ck.querySelector('button').addEventListener('click', () => { try { localStorage.setItem('les-cookies', '1'); } catch (e) {} ck.remove(); });
    document.body.prepend(ck); // первым в документе — с клавиатуры доступна сразу
  }

  /* ---------- Маска телефона: +7 (912) 345-67-89 ----------
     Первая 8 или 7 — код страны. Неполный номер не даёт отправить форму. Пропуск — data-native.
     Тот же код, что в WP-теме (assets/js/front.js). */
  const telNat = v => { let d = String(v).replace(/\D/g, ''); if (/^\s*\+/.test(v) ? d[0] === '7' : /^[78]/.test(d)) d = d.slice(1); return d.slice(0, 10); };
  const telFmt = (d, keep) => !d ? (keep === '+' ? '+' : keep ? '+7 (' : '') : '+7 (' + d.slice(0, 3) + (d.length > 3 ? ') ' + d.slice(3, 6) : '') + (d.length > 6 ? '-' + d.slice(6, 8) : '') + (d.length > 8 ? '-' + d.slice(8, 10) : '');
  const telPos = (s, n) => { if (!n) return Math.min(4, s.length); for (let i = 4, c = 0; i < s.length; i++) if (/\d/.test(s[i]) && ++c === n) return i + 1; return s.length; };
  function telSet(inp, d, keep, caretN) {
    const s = telFmt(d, keep); inp.value = s;
    inp.setCustomValidity(d.length && d.length < 10 ? 'Введите номер полностью: +7 (XXX) XXX-XX-XX' : '');
    if (caretN != null && document.activeElement === inp) { const p = telPos(s, caretN); inp.setSelectionRange(p, p); }
  }
  function telMask(inp) {
    if (inp._tel || inp.classList.contains('sr-only') || inp.closest('[data-native]')) return;
    inp._tel = true;
    if (!inp.placeholder || inp.placeholder === '+7') inp.placeholder = '+7 (___) ___-__-__';
    if (inp.value) telSet(inp, telNat(inp.value), false);
    inp.addEventListener('input', () => {
      const raw = inp.value, c = inp.selectionStart ?? raw.length;
      telSet(inp, telNat(raw), /\d/.test(raw) || (raw.trim() === '+' && '+'), c >= raw.length ? 10 : telNat(raw.slice(0, c)).length);
    });
    inp.addEventListener('keydown', e => {
      if (e.key !== 'Backspace' || inp.selectionStart !== inp.selectionEnd) return;
      const s = inp.value, c = inp.selectionStart;
      if (c > 4 && /\d/.test(s[c - 1])) return; // обычное удаление цифры — разберётся input
      e.preventDefault();
      const d = telNat(s), n = c > 4 ? telNat(s.slice(0, c)).length : 0;
      if (!n) { if (!d) telSet(inp, '', false); return; }
      telSet(inp, d.slice(0, n - 1) + d.slice(n), true, n - 1);
    });
    inp.addEventListener('blur', () => { if (!telNat(inp.value)) telSet(inp, '', false); });
    const f = inp.form; if (f) f.addEventListener('reset', () => setTimeout(() => inp.setCustomValidity(''), 0));
  }
  const telScan = root => { if (!root.querySelectorAll) return; if (root.matches && root.matches('input[type=tel]')) telMask(root); root.querySelectorAll('input[type=tel]').forEach(telMask); };
  telScan(document);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(telScan))).observe(document.body, { childList: true, subtree: true }); // поля, которые рисует скрипт
  /* сертификаты: готовый баланс или своя сумма */
  if (document.getElementById('ceForm')) {
    const own = $('#ce-own'), sum = $('#ce-s'), out = $('#ceSum'), radios = $$('input[name="ce-sum"]');
    const upd = () => {
      const v = own.checked ? +sum.value : +radios.find(r => r.checked).value;
      sum.required = own.checked; sum.min = own.checked ? 1000 : ''; // при готовом балансе своя сумма не мешает отправке
      out.textContent = v > 0 ? v.toLocaleString('ru-RU') + '\u00a0₽' : 'впишите сумму';
    };
    const pickOwn = () => { own.checked = true; upd(); };
    radios.forEach(r => r.addEventListener('change', () => { upd(); if (r === own && !own.matches(':focus-visible')) sum.focus(); }));
    sum.addEventListener('pointerdown', pickOwn); sum.addEventListener('input', pickOwn); // не focus: Tab через поле не должен менять выбор
    upd();
  }

  /* routing */
  const pages = $$('section.page'), navLinks = $$('[data-nav]');
  function route(){
    const full = (location.hash || '#' + HERE).slice(1), qi = full.indexOf('?'), h = qi < 0 ? full : full.slice(0, qi), qs = qi < 0 ? '' : full.slice(qi + 1);
    let page = h, anchor = null;
    if (h === 'booking') { applyBkParams(qs); renderBooking(); }
    if (h.startsWith('room-')) { page = 'room'; fillRoom(h.slice(5)); }
    else if (h.startsWith('booking-')) { page = 'booking'; applyBkParams('type=' + h.slice(8)); renderBooking(); }
    else if (h.startsWith('tour-')) { page = 'tour'; fillTour(h.slice(5)); }
    else if (h.startsWith('event-')) { let rest = h.slice(6); page = 'eventitem'; if (rest.endsWith('-form')) { rest = rest.slice(0,-5); anchor = 'x-form'; } fillEvent(rest); }
    else if (h.includes('-')) { const base = h.split('-')[0]; if (document.querySelector(`[data-page="${base}"]`)) { page = base; anchor = h; } }
    if (!document.querySelector(`[data-page="${page}"]`)) { const u = MP_FILES[page] && page !== HERE ? MP_FILES[page] + '#' + full : null; if (u) { location.replace(u); return; } page = HERE; }
    pages.forEach(p => p.classList.toggle('on', p.dataset.page === page));
    const navPage = page==='eventitem' ? (/^#event-(banquet|conference|restaurant|main|fire|terrace)/.test(location.hash) ? 'restaurant' : 'events') : page==='tour' ? 'leisure' : page;
    navLinks.forEach(a => a.dataset.nav === navPage ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
    $('#nav').classList.remove('open'); $('#burger').setAttribute('aria-expanded','false');
    requestAnimationFrame(() => { const sec = document.querySelector(`[data-page="${page}"]`), vis = sec && sec.querySelector('.lay:not([hidden])'), suf = anchor ? anchor.split('-').slice(1).join('-') : ''; const el = anchor && ((vis && vis.querySelector(`[data-anchor="${suf}"]`)) || document.getElementById(anchor)); if (el) el.scrollIntoView({block:'start'}); else window.scrollTo(0,0); });
  }
  window.addEventListener('hashchange', route);
  $('#burger').addEventListener('click', e => { const o = $('#nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', String(o)); });

  /* ===== проживание: 6 видов ===== */
  const FEAT = {econom:{}, 'econom-plus':{}, standard:{}, comfort:{terrace:1}, apartments:{wardrobe:1}, cottage:{pets:1,terrace:1,kitchen:1,wardrobe:1}};
  const LAYS = [
    ['Карточки','исходный вид: герой и сетка'],
    ['Экскурсия по номерам','список слева, галерея справа'],
    ['Лента','широкие строки с фото'],
    ['Два мира','пол-экрана и раскрывающиеся панели'],
    ['Мозаика','крупные фото-плитки'],
    ['Схема территории','кликабельный план']
  ];
  const yes = v => v ? '<span class="yes">Да</span>' : '<span class="no">—</span>';
  // 2: экскурсия
  let tourRoom = 'cottage', tourShot = 0;
  $('#tourList').innerHTML = ROOMS.map(r => `<button type="button" role="tab" data-tour="${r.id}" aria-selected="false">${img(r.img, '')}<div><b>${r.name}</b><span>${r.type==='cottage'?'Коттедж · до 4 гостей':'Отель'}</span></div></button>`).join('');
  function renderTour(){
    const r = ROOMS.find(x => x.id===tourRoom);
    $$('[data-tour]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tour===tourRoom)));
    $('#tourView').innerHTML = `<div class="tour-main">${img(r.gal[tourShot], r.name, false)}</div><div class="tour-thumbs">${r.gal.map((g,i) => `<button type="button" data-shot="${i}" aria-pressed="${i===tourShot}" aria-label="Фото ${i+1}">${img(g,'')}</button>`).join('')}</div><div class="tour-info"><div class="stack" style="gap:10px"><span class="tag${r.type==='cottage'?' pine':''}" style="justify-self:start">${r.type==='cottage'?'Лесная деревня':'Отель'}</span><h3>${r.name}</h3><p class="muted">${r.text}</p><ul class="ticks">${r.amen.map(a => `<li>${a}</li>`).join('')}</ul></div><div class="summary" style="position:static"><span class="muted" style="font-size:13px">за ночь, завтрак включён</span><div style="font-size:24px;font-weight:700">от [цена] ₽</div><a class="btn btn-accent" href="#booking?room=${r.id}" data-dlg="${r.id}">Выбрать даты</a><a class="btn btn-line" href="#room-${r.id}">Страница номера</a></div></div>`;
    $$('[data-shot]').forEach(b => b.addEventListener('click', () => { tourShot = +b.dataset.shot; renderTour(); }));
  }
  $$('[data-tour]').forEach(b => b.addEventListener('click', () => { tourRoom = b.dataset.tour; tourShot = 0; renderTour(); }));
  renderTour();
  // 3: лента
  const FEED = ['cottage','comfort','apartments','standard','econom-plus','econom'];
  $('#feedNav').innerHTML = FEED.map(id => { const r = ROOMS.find(x => x.id===id); return `<button type="button" class="chip" data-jump="feed-${id}">${r.name}</button>`; }).join('');
  $('#feed').innerHTML = FEED.map((id,i) => { const r = ROOMS.find(x => x.id===id); return `<article class="feed-row" id="feed-${id}"><a class="feed-shots" href="#room-${r.id}" aria-label="${r.name} — фото">${r.gal.slice(0,3).map((g,j) => img(g, j ? '' : r.name)).join('')}</a><div class="stack"><span class="n">${String(i+1).padStart(2,'0')} · ${r.type==='cottage'?'Лесная деревня':'Отель'}</span><h2>${r.name}</h2><p class="lead muted">${r.text}</p><p style="font-size:14px">${r.meta}</p><div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding-top:6px"><b style="font-size:20px">от [цена] ₽</b><span class="muted" style="font-size:13px">за ночь</span></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-accent" href="#booking?room=${r.id}" data-dlg="${r.id}">Выбрать даты</a><a class="btn btn-line" href="#room-${r.id}">Подробнее</a></div></div></article>`; }).join('');
  $$('[data-jump]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.jump).scrollIntoView({behavior:'smooth', block:'start'})));
  // 4: два мира — раскрывающиеся панели
  const HOT = ROOMS.filter(r => r.type==='hotel');
  $('#wHotel').innerHTML = HOT.map((r,i) => `<div class="acc-p${i===3?' open':''}" data-acc="${r.id}" role="button" tabindex="0" aria-expanded="${i===3}" aria-label="${r.name}">${img(r.img, '')}<span class="lbl">${r.name}</span><div class="body"><div class="tags"><span>Отель</span>${r.meta.split(' · ').slice(1).map(t => `<span>${t}</span>`).join('')}</div><h3>${r.name}</h3><p>${r.text}</p><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><b style="font-size:18px">от [цена] ₽</b><a class="btn btn-accent btn-sm" href="#room-${r.id}">Подробнее</a><a class="btn btn-sm" style="background:#fff;color:var(--fg)" href="#booking-hotel">Даты</a></div></div></div>`).join('');
  function openAcc(el){ $$('.acc-p').forEach(p => { const o = p === el; p.classList.toggle('open', o); p.setAttribute('aria-expanded', String(o)); }); }
  $$('.acc-p').forEach(p => { p.addEventListener('click', e => { if (!e.target.closest('a')) openAcc(p); }); p.addEventListener('keydown', e => { if (e.key==='Enter' || e.key===' ') { e.preventDefault(); openAcc(p); } }); });
  $$('[data-world]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById('w-' + a.dataset.world); if (t) t.scrollIntoView({behavior:'smooth', block:'start'}); }));
  // 5: мозаика
  const BENTO = [['cottage','b1'],['comfort','b2'],['apartments',''],['standard',''],['econom','b2'],['econom-plus','b2']];
  $('#bento').innerHTML = BENTO.map(([id,c]) => { const r = ROOMS.find(x => x.id===id); return `<a class="${c}" href="#room-${r.id}">${img(r.img, r.name)}<div><h3>${r.name}</h3><span>от [цена] ₽ · ${r.type==='cottage'?'до 4 гостей':'отель'}</span></div></a>`; }).join('');
  // 6: схема
  const SPOTS = {
    hotel:{title:'Отель · 21 номер', img:'rooms-11', text:'Пять категорий: эконом, эконом+, стандарт, комфорт с террасой, апартаменты. Кухонная зона на каждом этаже.', links:[['#room-standard','Номера отеля'],['#booking-hotel','Даты и цены']]},
    cottage:{title:'Лесная деревня · 5 коттеджей', img:'house-07', text:'Домики до 4 гостей с кухней-гостиной и верандой. Можно с питомцем, своя парковка.', links:[['#room-cottage','О коттедже'],['#booking-cottage','Даты и цены']]},
    restaurant:{title:'Ресторан «Лесной»', img:'index-12', text:'Завтраки для гостей клуба. Основной зал на 25 гостей, каминный на 15, летом терраса у пруда.', links:[['#restaurant','О ресторане'],['#restaurant-halls','Залы'],['#restaurant-book','Забронировать стол']]},
    sauna:{title:'Финская сауна', img:'uslugi-10', text:'Компания до 10 человек. 1 000 ₽ в час, от 3 часов, предзаказ за 3 часа.', links:[['#leisure-sauna','Подробнее'],['#leisure-form','Заказать']]}
  };
  function showSpot(k){
    const s = SPOTS[k];
    $$('.pin').forEach(p => p.setAttribute('aria-pressed', String(p.dataset.spot===k)));
    $('#planCard').innerHTML = `${img(s.img, s.title, false)}<div class="in"><h3>${s.title}</h3><p class="muted" style="font-size:14px">${s.text}</p><div style="display:flex;gap:8px;flex-wrap:wrap">${s.links.map(([h,t],i) => `<a class="btn ${i?'btn-line':'btn-accent'} btn-sm" href="${h}">${t}</a>`).join('')}</div></div>`;
  }
  $$('.pin').forEach(p => p.addEventListener('click', () => showSpot(p.dataset.spot)));
  showSpot('cottage');
  $('#planRooms').innerHTML = ROOMS.map(roomCard).join('');
  // ресторан
  const RLAYS = [
    ['Классика','исходный вид'],
    ['Вечер в «Лесном»','история крупными кадрами'],
    ['Меню первым','фестивальный сет и меню'],
    ['Залы','выбор зала и бронь стола'],
    ['История в слайдах','пять кадров о ресторане'],
    ['День в ресторане','от завтрака до банкета']
  ];
  const HALLS = [
    {id:'main', name:'Основной зал', cap:'до 25 гостей', img:'index-12', text:'Зал на первом этаже для ужина с друзьями и семейного обеда.'},
    {id:'fire', name:'Каминный зал', cap:'до 15 гостей', img:'index-14', text:'Небольшой зал у живого огня — для камерного ужина или своей компании. Можно забронировать отдельно.'},
    {id:'terrace', name:'Летняя терраса', cap:'летом', img:'index-13', text:'В тёплый сезон двери ресторана открываются на террасу с видом на пруд.'},
    {id:'banquet', name:'Банкетный зал', cap:'до 80 гостей', img:'uslugi-17', text:'Второй этаж, 140 м² в эко-стиле с балконом. Для свадеб, юбилеев и корпоративов. Аренда 2 000 ₽/час.'}
  ];
  let hall = 'fire';
  $('#hallTabs').innerHTML = HALLS.map(h => `<button type="button" class="chip" role="tab" data-hall="${h.id}">${h.name} · ${h.cap}</button>`).join('');
  $('#r4-h').innerHTML = HALLS.map(h => `<option value="${h.id}">${h.name}</option>`).join('');
  function renderHall(){
    const h = HALLS.find(x => x.id===hall);
    $$('[data-hall]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.hall===hall)));
    $('#r4-h').value = hall;
    $('#hallView').innerHTML = `<div class="ph">${img(h.img, h.name, false)}</div><div class="stack" style="gap:8px"><span class="tag" style="justify-self:start">${h.cap}</span><h3>${h.name}</h3><p class="muted">${h.text}</p><a class="btn btn-line" style="justify-self:start" href="#event-${h.id}">Подробнее о зале</a></div>`;
  }
  $$('[data-hall]').forEach(b => b.addEventListener('click', () => { hall = b.dataset.hall; renderHall(); }));
  $('#r4-h').addEventListener('change', e => { hall = e.target.value; renderHall(); });
  renderHall();
  // ресторан: слайды
  const slides = $('#slides'), slN = slides.children.length;
  $('#slDots').innerHTML = [...slides.children].map((_,i) => `<button type="button" role="tab" data-sl="${i}" aria-label="Слайд ${i+1}"></button>`).join('');
  const slGo = i => slides.scrollTo({left: ((i + slN) % slN) * slides.clientWidth, behavior:'smooth'});
  const slCur = () => Math.round(slides.scrollLeft / Math.max(1, slides.clientWidth));
  const slSync = () => $$('[data-sl]').forEach(b => b.setAttribute('aria-selected', String(+b.dataset.sl === slCur())));
  slides.addEventListener('scroll', () => { clearTimeout(slides._t); slides._t = setTimeout(slSync, 60); });
  $$('[data-sl]').forEach(b => b.addEventListener('click', () => slGo(+b.dataset.sl)));
  $('#slPrev').addEventListener('click', () => slGo(slCur() - 1));
  $('#slNext').addEventListener('click', () => slGo(slCur() + 1));
  slides.addEventListener('keydown', e => { if (e.key==='ArrowRight') slGo(slCur()+1); if (e.key==='ArrowLeft') slGo(slCur()-1); });
  slSync();
  // галерея
  const PH = {
    'Территория':['index-24','index-09','events-27','index-10','index-11','events-28','events-02','house-06','house-07','about-us-09','rooms-11','house-05','events-25'],
    'Номера':['rooms-12','rooms-02','index-17','rooms-16','rooms-13','rooms-15','rooms-17','index-05'],
    'Коттеджи':['index-06','house-08','house-03','house-04','house-09','house-10','house-11','house-12'],
    'Ресторан':['restoran-09','index-12','restoran-05','index-14','restoran-19','restoran-13','index-13','restoran-23','restoran-07','restoran-17','restoran-08','restoran-24','restoran-10','index-16','restoran-21','restoran-15','restoran-12','restoran-16','restoran-18','restoran-22','index-02','events-16','events-19','events-20'],
    'Мероприятия':['index-07','events-22','uslugi-18','events-14','uslugi-17','events-15','spec-05','uslugi-22','events-23','uslugi-16','events-09','uslugi-14','events-11','uslugi-15','events-17','events-18','spec-08','uslugi-21','uslugi-23','events-33','events-31','spec-06'],
    'Отдых':['outdoor-12','about-us-08','outdoor-06','uslugi-10','outdoor-09','outdoor-03','outdoor-05','uslugi-09','outdoor-11','index-18','uslugi-12','outdoor-04','outdoor-02','uslugi-11','outdoor-13','restoran-14','outdoor-14','uslugi-13','outdoor-08','outdoor-10','uslugi-02','certificate-03','weekend-06','weekend-08','weekend-04','weekend-05','weekend-03','weekend-07','restoran-20','spec-07','events-08','events-36','events-38','uslugi-07','events-37','events-39','uslugi-08'],
    'Зима и Новый год':['index-04','corp-03','newyear-02','corp-04','newyear-09','corp-07','index-03','corp-05','newyear-07','corp-06','newyear-08','corp-09','newyear-03','corp-08','events-32','newyear-06','corp-11']
  };
  const ALLPH = (() => { const lists = Object.entries(PH).map(([c,l]) => l.map(n => ({n, c}))), out = []; for (let i = 0; lists.some(l => i < l.length); i++) lists.forEach(l => { if (i < l.length) out.push(l[i]); }); return out; })();
  let galCat = 'Все', galList = [];
  $('#galTabs').innerHTML = ['Все', ...Object.keys(PH)].map(c => `<button type="button" class="chip" role="tab" data-gcat="${c}">${c} <span class="num" style="opacity:.6">${c==='Все' ? ALLPH.length : PH[c].length}</span></button>`).join('');
  function renderGal(){
    galList = galCat==='Все' ? ALLPH : ALLPH.filter(p => p.c===galCat);
    $$('[data-gcat]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.gcat===galCat)));
    $('#galCount').textContent = galList.length + ' фото · нажмите, чтобы открыть';
    $('#galGrid').innerHTML = galList.map((p,i) => `<button type="button" data-lb="${i}" aria-label="Открыть фото: ${p.c}">${img(p.n,'')}<span class="cap">${p.c}</span></button>`).join('');
    $$('#galGrid [data-lb]').forEach(b => b.addEventListener('click', () => lbOpen(galList.map(p => ({src:'img/'+p.n+'.jpg', c:p.c})), +b.dataset.lb)));
  }
  $$('[data-gcat]').forEach(b => b.addEventListener('click', () => { galCat = b.dataset.gcat; renderGal(); }));
  let lbi = 0, lbSet = [];
  const lbShow = i => { lbi = (i + lbSet.length) % lbSet.length; const p = lbSet[lbi]; $('#lbImg').src = p.src; $('#lbImg').alt = (p.c || 'Фото') + ', фото ' + (lbi+1); $('#lbCap').textContent = (p.c ? p.c + ' · ' : '') + (lbi+1) + ' из ' + lbSet.length; };
  const lbOpen = (set, i) => { lbSet = set; lbShow(i); $('#lightbox').hidden = false; $('#lbClose').focus(); };
  document.addEventListener('click', e => { const cell = e.target.closest('.gal > div'); if (!cell) return; const g = cell.parentElement, cells = [...g.children].filter(c => c.querySelector('img')); lbOpen(cells.map(c => { const im = c.querySelector('img'); return { src: im.currentSrc || im.src, c: im.alt }; }), cells.indexOf(cell)); });
  document.addEventListener('keydown', e => { if ((e.key==='Enter'||e.key===' ') && e.target.matches && e.target.matches('.gal > div')) { e.preventDefault(); e.target.click(); } });
  const tagGal = () => $$('.gal > div').forEach(c => { if (!c.hasAttribute('tabindex')) { c.tabIndex = 0; c.setAttribute('role','button'); c.setAttribute('aria-label','Открыть фото'); } });
  new MutationObserver(tagGal).observe(document.body, {childList:true, subtree:true}); tagGal();
  renderGal();
  $('#lbClose').addEventListener('click', () => $('#lightbox').hidden = true);
  $('#lbPrev').addEventListener('click', () => lbShow(lbi - 1));
  $('#lbNext').addEventListener('click', () => lbShow(lbi + 1));
  $('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') $('#lightbox').hidden = true; });
  document.addEventListener('keydown', e => { if ($('#lightbox').hidden) return; if (e.key==='Escape') $('#lightbox').hidden = true; if (e.key==='ArrowLeft') lbShow(lbi-1); if (e.key==='ArrowRight') lbShow(lbi+1); });
  window.addEventListener('hashchange', () => { $('#lightbox').hidden = true; });
  // ===== мероприятия: данные =====
  const EV = {
    banquet:{kind:'venue', name:'Банкетный зал', short:'Банкетный зал', badge:'до 80 гостей', cap:80, img:'uslugi-18',
      lead:'Зал 140 м² в эко-стиле на втором этаже ресторана «Лесной», с балконом. Для свадеб, юбилеев и корпоративов до 80 гостей.',
      facts:[['80','гостей'],['140 м²','площадь'],['2 000 ₽','аренда в час'],['2 этаж','ресторана, балкон']],
      feats:['Выделенный Wi-Fi','Гардероб и кулер с водой','Отдельный санузел','Проектор, флипчарт, маркеры — 1 500 ₽ в день','Банкетное меню ресторана «Лесной»','Номера для гостей на 80 мест'],
      gal:['uslugi-18','uslugi-17','uslugi-14','uslugi-15','index-16','events-16'], rel:['wedding','corporate','birthday']},
    restaurant:{kind:'venue', name:'Ресторан «Лесной»: основной и каминный залы', short:'Ресторан', badge:'25 + 15 гостей', cap:25, img:'index-14',
      lead:'Первый этаж ресторана: основной зал на 25 гостей и каминный на 15. Летом двери открываются на террасу с видом на пруд.',
      facts:[['25','гостей в основном зале'],['15','в каминном зале'],['Терраса','летом, у пруда'],['Детское','меню есть']],
      feats:['Каминный зал можно забронировать отдельно','Авторская уральская кухня шефа Михаила Макарова','Барная карта','Детское меню','Летняя терраса с видом на пруд'],
      gal:['index-14','index-12','index-13','restoran-17','restoran-09','events-32'], rel:['birthday','wedding','corporate']},
    main:{kind:'venue', parent:'restaurant', name:'Основной зал ресторана', short:'Основной зал', badge:'до 25 гостей', cap:25, img:'index-12',
      lead:'Светлый зал на первом этаже ресторана «Лесной» — для ужина с друзьями, семейного обеда или небольшого праздника до 25 гостей.',
      facts:[['25','гостей'],['1 этаж','ресторана «Лесной»'],['Завтраки','для гостей клуба'],['Детское','меню']],
      feats:['Авторская уральская кухня шефа Михаила Макарова','Барная карта','Детское меню','Банкетное меню для праздников','Рядом каминный зал и летняя терраса'],
      gal:['index-12','restoran-21','restoran-19','restoran-23','restoran-07','restoran-24'], rel:['birthday','wedding','corporate']},
    fire:{kind:'venue', parent:'restaurant', name:'Каминный зал', short:'Каминный зал', badge:'до 15 гостей', cap:15, img:'index-14',
      lead:'Небольшой зал у живого огня — для камерного ужина, семейного праздника или своей компании до 15 гостей. Можно забронировать отдельно.',
      facts:[['15','гостей'],['Камин','живой огонь'],['Отдельно','можно забронировать'],['1 этаж','ресторана «Лесной»']],
      feats:['Зал можно забронировать целиком под свою компанию','Уютный камин и поленница','Меню ресторана «Лесной» и барная карта','Детское меню','Подходит для дня рождения, помолвки, семейного ужина'],
      gal:['index-14','events-32','newyear-08','index-03','corp-06','newyear-02'], rel:['birthday','wedding','corporate']},
    terrace:{kind:'venue', parent:'restaurant', name:'Летняя терраса', short:'Летняя терраса', badge:'летом', cap:0, img:'index-13',
      lead:'В тёплый сезон двери ресторана открываются на террасу с видом на пруд: завтраки на свежем воздухе, ужины под гирляндами, фуршеты и welcome-зоны.',
      facts:[['Летом','сезон работы'],['Пруд','вид с террасы'],['Гирлянды','вечерняя подсветка'],['Рядом','основной зал']],
      feats:['Вид на пруд и сосны','Завтраки и ужины на свежем воздухе','Подходит для фуршета и welcome-зоны','Рядом летняя веранда, беседки и подиум','Меню ресторана «Лесной» и барная карта'],
      gal:['index-13','restoran-09','restoran-17','events-25','restoran-10','restoran-05'], rel:['wedding','birthday','corporate']},
    conference:{kind:'venue', name:'Конференц-зал в отеле', short:'Конференц-зал', badge:'49 м²', cap:0, img:'uslugi-22',
      lead:'Малый зал на первом этаже отеля с отдельным выходом на уличную террасу — пространства можно совместить. Для семинаров, сессий и групповых занятий.',
      facts:[['49 м²','площадь'],['1 000 ₽','аренда в час'],['Терраса','отдельный выход'],['1 этаж','отеля']],
      feats:['Проектор, флипчарт, маркеры — 1 500 ₽ в день','Выход на уличную террасу','Подходит для йоги и групповых занятий','Кофе-брейки и обеды от ресторана «Лесной»','Проживание участников в отеле и коттеджах'],
      gal:['uslugi-22','uslugi-21','uslugi-16','spec-08','events-31','events-33'], rel:['business','retreat','corporate']},
    corporate:{kind:'format', name:'Корпоративы', short:'Корпоратив', badge:'для компаний', img:'events-14',
      lead:'Нетривиальные сценарии для небольших и взыскательных компаний: мастер-классы шефа, интеллектуальные квесты, диско open air. Можно закрыть под вас весь клуб.',
      facts:[['от 4 900 ₽','на человека'],['80','мест для проживания'],['Весь клуб','можно закрыть под вас'],['Подарок','организатору — проживание']],
      feats:['Кулинарные мастер-классы от шеф-повара','Интеллектуальные квесты','Диско open air','Квадроциклы и велопрокат, групповые выезды','Организатору проживание в подарок — при группе от 20 гостей с проживанием'],
      gal:['events-14','events-15','events-18','events-17','events-09','events-11'], venues:['banquet','restaurant','conference']},
    wedding:{kind:'format', name:'Свадьбы', short:'Свадьба', badge:'бонусы молодожёнам', img:'index-07',
      lead:'Церемония на летней веранде или у пруда, банкет в зале, отель и эко-домики — для отдыха всей компании после ярких эмоций.',
      facts:[['до 80','гостей на банкете'],['Номер','с террасой в подарок'],['18:00','поздний выезд'],['−10%','гостям на проживание']],
      feats:['Молодожёнам номер с террасой в подарок','Поздний выезд до 18:00','Гостям скидка 10% на проживание','Церемония у пруда или на веранде','Банкет в зале на 80 гостей'],
      gal:['index-07','events-22','events-23','uslugi-18','index-17','house-04'], venues:['banquet','restaurant']},
    birthday:{kind:'format', name:'Дни рождения', short:'День рождения', badge:'−20% на номер', img:'spec-07',
      lead:'Необычный день рождения среди сосен: ужин у камина, беседка с грилем, сауна для своей компании и номер со скидкой.',
      facts:[['−20%','на номер выбранной категории'],['±7 дней','от даты рождения'],['15','гостей у камина'],['до 10','человек в сауне']],
      feats:['Скидка 20% на один номер — за 7 дней до и 7 дней после дня рождения','Каминный зал на 15 гостей','Беседка под гриль-меню','Финская сауна до 10 человек','Детское меню и площадка'],
      gal:['spec-07','restoran-20','events-16','index-14','restoran-15','uslugi-10'], venues:['restaurant','banquet']},
    business:{kind:'format', name:'Деловые мероприятия', short:'Деловое мероприятие', badge:'форумы, конференции', img:'index-08',
      lead:'Форумы, конференции, презентации и стратегические сессии. Высокий уровень организации, техническое оснащение и сервис — в часе от Екатеринбурга.',
      facts:[['2 зала','банкетный и конференц'],['Подиум','на улице'],['Веранда','и беседки'],['80','мест для проживания']],
      feats:['Банкетный и малый конференц-залы','Летняя веранда, беседки, подиум на улице','Проектор и флипчарт','Кофе-брейки и банкеты от ресторана','Проживание участников'],
      gal:['index-08','uslugi-23','uslugi-16','events-11','uslugi-22','spec-08'], venues:['conference','banquet']},
    retreat:{kind:'format', name:'Йога и ретриты', short:'Йога-тур', badge:'вегетарианское меню', img:'events-33',
      lead:'Сеансы йоги и ретрит-практики среди соснового бора: только звуки леса и целебный воздух.',
      facts:[['50 м²','зал с панорамными окнами'],['1 000 ₽','аренда в час'],['Номер','организатору в подарок'],['Меню','вегетарианское']],
      feats:['Зал 50 м² с панорамными окнами на сосновый лес — 1 000 ₽ в час','Организатору номер в подарок — при группе от 5 номеров','Специальное вегетарианское меню','Прогулки по Бажовским местам'],
      gal:['events-33','spec-06','events-31','weekend-06','events-38','uslugi-07'], venues:['conference']}
  };
  const VEN_IDS = ['banquet','restaurant','conference'], FMT_IDS = ['corporate','wedding','birthday','business','retreat'];
  const evCard = id => { const e = EV[id]; return `<a class="card" href="#event-${id}"><div class="ph">${img(e.img, e.name)}<span class="badge">${e.badge}</span></div><h3>${e.kind==='venue'?e.short:e.name}</h3><p class="meta">${e.lead.split('. ')[0].replace(/\.$/,'')}.</p></a>`; };
  const evCardWide = id => { const e = EV[id]; return `<a class="card wide" href="#event-${id}"><div class="ph">${img(e.img, e.name)}<span class="badge">${e.badge}</span></div><h3>${e.name}</h3><p class="meta">${e.facts.slice(0,2).map(f => f.join(' ')).join(' · ')}</p></a>`; };
  function evForm(pfx, fmt){
    const opts = FMT_IDS.map(id => `<option${EV[id].short===fmt?' selected':''}>${EV[id].short}</option>`).join('') + '<option>Другое</option>';
    return `<div class="split" style="align-items:start"><div class="stack"><h2>Расскажите о празднике</h2><p class="muted">Менеджер свяжется, подберёт зал, меню и размещение для гостей. Мероприятия: <b class="num" style="color:var(--fg)">+7 932 618-09-64</b></p></div><div><form class="form" data-form><div class="r"><div class="fld"><label for="${pfx}-n">Имя</label><input id="${pfx}-n" required></div><div class="fld"><label for="${pfx}-p">Телефон</label><input id="${pfx}-p" type="tel" required placeholder="+7"></div></div><div class="r"><div class="fld"><label for="${pfx}-t">Формат</label><select id="${pfx}-t">${opts}</select></div><div class="fld"><label for="${pfx}-d">Дата</label><input id="${pfx}-d" type="date" value="2026-12-19"></div><div class="fld"><label for="${pfx}-g">Гостей</label><input id="${pfx}-g" type="number" min="1" max="80" value="30"></div></div><div class="foot"><label class="check"><input type="checkbox" id="${pfx}-ok" required checked> Согласен на обработку персональных данных</label><button class="btn btn-accent" type="submit">Отправить заявку</button></div></form><div class="done" role="status"><h3>Спасибо, заявка у нас</h3><p>Демо-версия: в рабочем сайте заявка придёт менеджеру по мероприятиям.</p></div></div></div>`;
  }
  // ===== главная мероприятий: виды 2–6 =====
  $('#evOcc').innerHTML = FMT_IDS.map((id,i) => { const e = EV[id]; return `<a class="occ-t${i===0?' big':''}" href="#event-${id}">${img(e.img, e.name)}<div><span class="tag" style="background:rgba(255,255,255,.9)">${e.badge}</span><h3>${e.name}</h3></div></a>`; }).join('');
  $('#evVen2').innerHTML = VEN_IDS.map(evCardWide).join('');
  $('#evVen3').innerHTML = VEN_IDS.map(id => { const e = EV[id]; const pct = e.cap ? Math.round(e.cap/80*100) : 0; return `<a class="venrow" href="#event-${id}"><div class="ph">${img(e.img, e.name)}</div><div class="stack" style="gap:10px"><h3>${e.name}</h3><p class="muted" style="font-size:14px">${e.lead}</p><div class="capbar" role="img" aria-label="${e.cap ? 'Вместимость до ' + e.cap + ' гостей из 80' : 'Вместимость уточняется'}"><span style="width:${pct||8}%"></span></div><div class="capl"><b>${e.cap ? 'до ' + e.cap + ' гостей' : 'вместимость [N]'}</b><span class="muted">${e.facts.find(f => /₽/.test(f[0])) ? e.facts.find(f => /₽/.test(f[0])).join(' ') : e.facts[2].join(' ')}</span></div></div><span class="link" style="align-self:center">Подробнее</span></a>`; }).join('');
  $('#evFmt3').innerHTML = FMT_IDS.map(id => `<a class="chip" href="#event-${id}">${EV[id].name}</a>`).join('');
  // конструктор
  let bFmt = 'birthday', bStay = 1;
  $('#bFmt').innerHTML = FMT_IDS.map(id => `<button type="button" class="chip" data-bfmt="${id}">${EV[id].short}</button>`).join('');
  function renderBuilder(){
    const g = +$('#bGuests').value; $('#bGuestsV').textContent = g;
    $$('[data-bfmt]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bfmt===bFmt)));
    $$('[data-bstay]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.bstay===bStay)));
    let fit = [];
    if (bFmt==='business' || bFmt==='retreat') fit.push('conference');
    if (g <= 15) fit.push('restaurant'); else if (g <= 25) fit.push('restaurant');
    if (g > 15 || bFmt==='wedding' || bFmt==='corporate') fit.push('banquet');
    fit = [...new Set(fit)];
    const e = EV[bFmt];
    $('#bOut').innerHTML = `<h3 style="font-size:20px">${e.name} на ${g} ${g%10===1&&g%100!==11?'гостя':'гостей'}</h3><p class="muted" style="font-size:14px">Подходящие площадки:</p><div class="stack" style="gap:10px">${fit.map(id => `<a class="mini" href="#event-${id}">${img(EV[id].img,'')}<div><b>${EV[id].short}</b><span>${EV[id].badge}${id==='restaurant' && g<=15 ? ' · каминный зал как раз на вашу компанию' : ''}</span></div></a>`).join('')}</div><ul class="ticks" style="margin-top:6px">${e.feats.slice(0,3).map(f => `<li>${f}</li>`).join('')}${bStay ? '<li>Проживание гостей в отеле и коттеджах — до 80 мест</li>' : ''}</ul><a class="btn btn-accent" href="#events-form" data-bsend style="justify-self:start">Отправить заявку с этими параметрами</a>`;
    const f = $('#evf4-t'); if (f) f.value = e.short; const gg = $('#evf4-g'); if (gg) gg.value = g;
  }
  $$('[data-bfmt]').forEach(b => b.addEventListener('click', () => { bFmt = b.dataset.bfmt; renderBuilder(); }));
  $$('[data-bstay]').forEach(b => b.addEventListener('click', () => { bStay = +b.dataset.bstay; renderBuilder(); }));
  $('#bGuests').addEventListener('input', renderBuilder);
  // сценарий дня
  const DAY = [
    ['Заезд','index-24','Встреча гостей','Заселение в отель и коттеджи с 16:00. Территория закрытая — можно закрыть под вас весь клуб.'],
    ['Днём','outdoor-06','Активности','Квадроциклы к Талькову камню, велопрокат, мастер-класс от шефа или квест — по выбору.'],
    ['Вечер','uslugi-18','Банкет','Банкетный зал до 80 гостей или каминный зал для небольшой компании. Программа и музыка — обсуждаем заранее.'],
    ['Ночь','events-27','Отдых','Номера и коттеджи на 80 мест в нескольких шагах от зала. Сауна и костровая зона.'],
    ['Утро','corp-08','Уха и завтрак','Завтрак в ресторане, а для зимнего корпоратива — уха на открытом огне. Выезд до 14:00.']
  ];
  $('#evDay').innerHTML = DAY.map(d => `<div class="day-step"><div class="day-dot">${d[0]}</div><div class="day-card">${img(d[1], d[2])}<div><h3>${d[2]}</h3><p class="muted">${d[3]}</p></div></div></div>`).join('');
  $('#evAll5').innerHTML = [...FMT_IDS, ...VEN_IDS].map(evCard).join('');
  // скролл-история
  $('#spFrame').innerHTML = FMT_IDS.map((id,i) => img(EV[id].img, EV[id].name, i>0).replace('<img', `<img data-sp="${i}"${i===0?' class="on"':''}`)).join('');
  $('#spSteps').innerHTML = FMT_IDS.map((id,i) => { const e = EV[id]; return `<article class="sp-step" data-spi="${i}"><div class="sp-mob">${img(e.img, e.name)}</div><span class="tag">${String(i+1).padStart(2,'0')} · ${e.badge}</span><h3>${e.name}</h3><p class="lead muted">${e.lead}</p><ul class="ticks">${e.feats.slice(0,3).map(f => `<li>${f}</li>`).join('')}</ul><a class="btn btn-dark" href="#event-${id}" style="justify-self:start">Подробнее</a></article>`; }).join('');
  if ('IntersectionObserver' in window){
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ const i = en.target.dataset.spi; $$('[data-sp]').forEach(im => im.classList.toggle('on', im.dataset.sp===i)); } }), {rootMargin:'-45% 0px -45% 0px'});
    $$('.sp-step').forEach(s => io.observe(s));
  }
  [2,3,4,5,6].forEach(n => { $('#evForm'+n).innerHTML = evForm('evf'+n, ''); });
  renderBuilder();
  // ===== внутренняя страница мероприятия: 6 видов =====
  const ELAYS = [['Классика','фото, факты, что входит'],['Галерея сбоку','закреплённые фото слева'],['Журнал','крупный текст и фото'],['Сначала цифры','факты и иконки'],['Слайды','полноэкранные фото'],['Сначала заявка','форма наверху']];
  let evId = 'banquet';
  function evRel(e){ const ids = e.kind==='venue' ? e.rel : e.venues; return `<div class="sec"><div class="sec-head"><h2>${e.kind==='venue' ? 'Что здесь проводят' : 'Где провести'}</h2><a class="link" href="#events">Все мероприятия</a></div><div class="row" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))">${ids.map(evCard).join('')}</div></div>`; }
  const crumbs = e => `<nav class="crumbs" aria-label="Путь" style="justify-content:flex-start;color:var(--muted)"><a href="#home">Главная</a><span>/</span>${e.parent==='restaurant'?'<a href="#restaurant">Ресторан и залы</a>':'<a href="#events">Мероприятия</a>'}<span>/</span><span>${e.kind==='venue'?e.short:e.name}</span></nav>`;
  const factsHtml = e => `<div class="strip">${e.facts.map(f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>`;
  const featsHtml = e => `<ul class="ticks">${e.feats.map(f => `<li>${f}</li>`).join('')}</ul>`;
  function fillEvent(id){
    evId = EV[id] ? id : 'banquet'; const e = EV[evId], fmt = e.kind==='format' ? e.short : '';
    const L = {};
    L[1] = `<div class="hero page-hero">${img(e.img, e.name, false)}<div class="hero-in"><nav class="crumbs" aria-label="Путь"><a href="#home">Главная</a><span>/</span>${e.parent==='restaurant'?'<a href="#restaurant">Ресторан и залы</a>':'<a href="#events">Мероприятия</a>'}<span>/</span><span>${e.short}</span></nav><h1>${e.name}</h1><p class="sub">${e.lead}</p><div><a class="btn btn-accent" href="#event-${evId}-form">Оставить заявку</a></div></div></div><div class="sec">${factsHtml(e)}</div><div class="sec"><div class="split" style="align-items:start"><div class="stack"><h2>Что входит</h2>${featsHtml(e)}</div><div class="gal" style="aspect-ratio:4/3;grid-template-columns:1fr 1fr">${e.gal.slice(1,4).map(g => `<div>${img(g,'')}</div>`).join('')}</div></div></div>${evRel(e)}<div class="sec" data-anchor="form">${evForm('ei1', fmt)}</div>`;
    L[2] = `<div class="sec" style="padding-top:44px">${crumbs(e)}<div class="ev2"><div class="ev2-pics">${e.gal.map((g,i) => `<div class="${i===0?'w':''}">${img(g, i?'':e.name, i>1)}</div>`).join('')}</div><div class="stack ev2-txt"><span class="tag" style="justify-self:start">${e.badge}</span><h2 style="font-size:clamp(28px,3.4vw,44px)">${e.name}</h2><p class="lead muted">${e.lead}</p><ul class="list">${e.facts.map(f => `<li><span>${f[1]}</span><span><b style="color:var(--fg)">${f[0]}</b></span></li>`).join('')}</ul><h3 style="font-size:18px">Что входит</h3>${featsHtml(e)}<div data-anchor="form" style="margin-top:8px">${evForm('ei2', fmt).replace('<div class="split" style="align-items:start"><div class="stack"><h2>Расскажите о празднике</h2>','<div><div class="stack" style="display:none"><h2>.</h2>')}</div></div></div></div>${evRel(e)}`;
    L[3] = `<div class="sec" style="padding-top:44px">${crumbs(e)}<h2 class="mag-t">${e.name}</h2><p class="mag-lead">${e.lead}</p></div><div class="mag-ph">${img(e.gal[0], e.name, false)}</div><div class="sec"><div class="mag-cols"><div><h3>Что входит</h3>${featsHtml(e)}</div><div><h3>Коротко</h3><ul class="list">${e.facts.map(f => `<li><span>${f[1]}</span><span><b style="color:var(--fg)">${f[0]}</b></span></li>`).join('')}</ul></div></div></div><div class="sec"><div class="eve-pics mag3" style="grid-template-columns:1fr 1fr 1fr">${e.gal.slice(1,4).map(g => img(g,'')).join('')}</div></div>${evRel(e)}<div class="sec" data-anchor="form">${evForm('ei3', fmt)}</div>`;
    L[4] = `<div class="sec" style="padding-top:44px">${crumbs(e)}<div class="sec-head" style="margin-top:12px"><div><h2 style="font-size:clamp(26px,3vw,38px)">${e.name}</h2><p class="muted" style="max-width:60ch">${e.lead}</p></div><a class="btn btn-accent" href="#event-${evId}-form">Оставить заявку</a></div><div class="bignums">${e.facts.map(f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div></div><div class="sec"><div class="sec-head"><h2>Что входит</h2></div><div class="amen">${e.feats.map(f => `<div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><b style="font-size:14px;font-weight:600">${f}</b></div>`).join('')}</div></div><div class="sec"><div class="row">${e.gal.slice(0,5).map(g => `<div class="card"><div class="ph">${img(g,'')}</div></div>`).join('')}</div></div>${evRel(e)}<div class="sec" data-anchor="form">${evForm('ei4', fmt)}</div>`;
    L[5] = `<div class="sec" style="padding-top:44px">${crumbs(e)}</div><div class="slides" style="margin-top:12px">${e.gal.slice(0,4).map((g,i) => `<article class="slide">${img(g, e.name, i>0)}<div class="in">${i===0 ? `<span>${e.badge}</span><h3>${e.name}</h3><p>${e.lead}</p>` : `<span>${String(i+1).padStart(2,'0')} / 04</span><h3>${e.feats[i-1] || ''}</h3>`}</div></article>`).join('')}</div><p class="muted" style="font-size:13px;text-align:center;margin-top:10px">Листайте слайды в сторону</p><div class="sec">${factsHtml(e)}</div><div class="sec"><div class="split" style="align-items:start"><div class="stack"><h2>Что входит</h2>${featsHtml(e)}</div><div data-anchor="form">${evForm('ei5', fmt).replace('<div class="split" style="align-items:start"><div class="stack"><h2>Расскажите о празднике</h2>','<div><div class="stack" style="display:none"><h2>.</h2>')}</div></div></div>${evRel(e)}`;
    L[6] = `<div class="sec" style="padding-top:44px">${crumbs(e)}<div class="ev6"><div class="ev6-card">${img(e.img, e.name, false)}<div class="in"><span class="tag" style="justify-self:start">${e.badge}</span><h2 style="font-size:24px">${e.name}</h2><p class="muted" style="font-size:14px">${e.lead}</p><ul class="list">${e.facts.map(f => `<li><span>${f[1]}</span><span><b style="color:var(--fg)">${f[0]}</b></span></li>`).join('')}</ul></div></div><div data-anchor="form"><h2 style="font-size:clamp(24px,2.6vw,32px);margin-bottom:16px">Заявка на «${e.kind==='venue'?e.short:e.name}»</h2>${evForm('ei6', fmt).replace('<div class="split" style="align-items:start"><div class="stack"><h2>Расскажите о празднике</h2>','<div><div class="stack" style="display:none"><h2>.</h2>')}<h3 style="font-size:18px;margin:24px 0 12px">Что входит</h3>${featsHtml(e)}</div></div></div><div class="sec"><div class="masonry" style="columns:3 220px">${e.gal.map(g => `<div style="margin:0 0 12px;break-inside:avoid;border-radius:12px;overflow:hidden">${img(g,'')}</div>`).join('')}</div></div>${evRel(e)}`;
    for (let n = 1; n <= 6; n++) $(`[data-page="eventitem"] > .lay[data-lay="${n}"]`).innerHTML = L[n];
  }
  fillEvent('banquet');
  $('#restVen').className = 'row'; $('#restVen').innerHTML = ['banquet','main','fire','terrace','conference'].map(evCard).join('');
  const EVLAYS = [['Классика','исходный вид'],['Повод','что празднуем и шаги'],['Площадки','шкала вместимости'],['Конструктор','повод и число гостей'],['Сценарий дня','от заезда до утра'],['Скролл-история','фото меняется при прокрутке']];
  // ===== туры на квадроциклах =====
  const TOURS = {
    obzor:{name:'Обзорная экскурсия', dur:'30 минут', km:'3–4 км', level:'начальный', kids:'от 5 лет', price:3900, price2:4900, from:false, img:'outdoor-09',
      lead:'Лёгкий маршрут для первого знакомства с квадроциклом и природным парком «Бажовские места». Можно с детьми от 5 лет.',
      route:[['Сбор и инструктаж','Трансфер до точки сбора, экипировка и инструктаж перед стартом.'],['Маршрут 3–4 км','Начальный уровень трассы — по лесным дорогам с инструктором.'],['Бажовские места','Посещение природного парка, остановка для фото.'],['Фото и видео','После тура получаете материалы с поездки.']],
      gal:['outdoor-09','outdoor-06','outdoor-10','uslugi-02','outdoor-08']},
    island:{name:'К Острову желаний', dur:'1 час', km:'7 км', level:'начальный', kids:'от 7 лет', price:7500, from:true, img:'outdoor-04',
      lead:'Захватывающая и разнообразная трасса: необычно-романтично для пар и драйвово для компаний. Привал у заповедного Острова желаний.',
      route:[['Сбор и инструктаж','Трансфер до точки сбора, экипировка и инструктаж.'],['Густой лес и бездорожье','Маршрут через лес, внедорожные участки под ЛЭП и грунтовую дорогу, вдоль водоёма.'],['Привал у Острова','Инструктор расскажет историю заповедного места и покажет лучшие точки для фото. Спуск к озеру и отдых у воды.'],['Фото и видео','Материалы с тура — в стоимости.']],
      gal:['outdoor-04','outdoor-11','outdoor-05','outdoor-13','outdoor-14']},
    talkov:{name:'Тальков камень', dur:'3 часа', km:'19 км', level:'средний', kids:'от 10 лет', price:15000, from:true, img:'outdoor-12',
      lead:'От Верхне-Сысертского водохранилища к природному памятнику — карьеру «Тальков камень»: высокие скалы, бирюзовое озеро глубиной 32 метра и атмосфера Бажовских мест.',
      route:[['Сбор и инструктаж','Трансфер до точки сбора у Верхне-Сысертского водохранилища, экипировка и инструктаж.'],['Вне туристических троп','Густой лес, болотистые участки, деревянные мосты, лесные речки и подъёмы. Здесь можно встретить косуль, зайцев и редких птиц.'],['Привал у Талькова камня','Экскурсия по скалам и история карьера, лучшие видовые точки, спуск к бирюзовому озеру и отдых у воды.'],['Обратный путь','Возвращение с инструктором. Фото и видео с тура — в стоимости.']],
      gal:['outdoor-12','about-us-08','outdoor-03','events-08','outdoor-02','events-36']}
  };
  const INC = [['Трансфер до точки сбора','M3 13l2-6h14l2 6v5H3zM7 18v2M17 18v2M3 13h18'],['Инструктаж перед стартом','M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c1-4 4-6 8-6s7 2 8 6'],['Сопровождение инструктором','M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],['Отдельный заправленный квадроцикл','M5 17a3 3 0 1 0 0 .1M19 17a3 3 0 1 0 0 .1M8 17h8l2-6h-6l-2-3H6'],['Шлем, подшлемник, куртка, штаны, сапоги','M4 14a8 8 0 0 1 16 0v3H4zM8 17v3h8v-3'],['Фото и видео с тура','M4 7h3l2-3h6l2 3h3v13H4zM12 10a4 4 0 1 1 0 8 4 4 0 0 1 0-8z']];
  const fmtR = n => n.toLocaleString('ru-RU').replace(/\u00a0/g,' ') + ' ₽';
  let tId = 'talkov', tQty = 1, tDouble = false;
  function renderBuy(){
    const t = TOURS[tId], unit = (tDouble && t.price2) ? t.price2 : t.price;
    $('#tbQty').textContent = tQty + ' ' + (tQty===1 ? 'квадроцикл' : tQty<5 ? 'квадроцикла' : 'квадроциклов');
    $('#tbTotal').textContent = (t.from ? 'от ' : '') + fmtR(unit * tQty);
    $$('[data-tseg]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.tseg==='2') === tDouble)));
  }
  function fillTour(id){
    tId = TOURS[id] ? id : 'talkov'; tQty = 1; tDouble = false; const t = TOURS[tId];
    $('#tourHero').innerHTML = `<div class="hero page-hero" style="min-height:clamp(340px,38vw,460px)">${img(t.img, t.name, false)}<div class="hero-in"><nav class="crumbs" aria-label="Путь"><a href="#home">Главная</a><span>/</span><a href="#leisure">Отдых</a><span>/</span><a href="#leisure-quad">Туры на квадроциклах</a></nav><h1>${t.name}</h1><div class="tour-chips"><span>${t.dur}</span><span>${t.km}</span><span>уровень: ${t.level}</span><span>дети ${t.kids}</span></div></div></div>`;
    $('#tourBody').innerHTML = `<div class="stack"><h2>О маршруте</h2><p class="lead muted">${t.lead}</p></div>
      <div class="stack"><h2>Как проходит тур</h2><ol class="stages">${t.route.map((r,i) => `<li><span class="k">${i+1}</span><div><b>${r[0]}</b><p>${r[1]}</p></div></li>`).join('')}</ol></div>
      <div class="gal tour-gal">${t.gal.slice(0,5).map((g,i) => `<div>${img(g, i?'':t.name, i>0)}</div>`).join('')}</div>
      <div class="stack"><h2>В стоимость входит</h2><div class="inc">${INC.map(x => `<div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x[1]}"/></svg>${x[0]}</div>`).join('')}</div></div>
      <div class="stack"><h2>Кто может ехать</h2><ul class="list"><li><span>Водитель</span><span>от 18 лет, права категории B</span></li><li><span>Дети</span><span>пассажирами ${t.kids}</span></li><li><span>Уровень трассы</span><span>${t.level}</span></li><li><span>Техника</span><span>BALTMOTORS Striker 500, CFORCE 500 · 32–39 л.с. · 2022–2025 г.в. · полный привод</span></li></ul></div>
      <div class="upsell">${img('uslugi-10','Финская сауна')}<div class="stack" style="gap:6px"><b style="font-size:17px">Закажите сауну вместе с туром</b><p class="muted" style="font-size:14px">Прогреться после поездки, особенно если пришлось немного промокнуть. 1 000 ₽ в час, минимум 3 часа.</p><a class="link" href="#leisure-sauna">О сауне</a></div></div>`;
    $('#tourBuy').innerHTML = `<span class="muted" style="font-size:13px">${t.dur} · ${t.km}</span><h3>${t.name}</h3>${t.price2 ? `<div class="seg" role="group" aria-label="Тип квадроцикла"><button type="button" data-tseg="1">Одноместный<span>${fmtR(t.price)}</span></button><button type="button" data-tseg="2">Двухместный<span>${fmtR(t.price2)}</span></button></div>` : `<p class="muted" style="font-size:14px">${fmtR(t.price)} за квадроцикл, стоимость уточнит менеджер</p>`}<div class="qty"><button type="button" data-tq="-1" aria-label="Меньше">−</button><b id="tbQty" class="num"></b><button type="button" data-tq="1" aria-label="Больше">+</button></div><div class="fld"><label for="tb-d">Дата</label><input id="tb-d" type="date" value="2026-11-07"></div><div class="fld"><label for="tb-p">Телефон</label><input id="tb-p" type="tel" placeholder="+7"></div><div class="tour-total"><span class="muted">Итого</span><b id="tbTotal" class="num"></b></div><button class="btn btn-accent" type="button" id="tbGo">Оставить заявку</button><div class="done" id="tbDone" role="status"><h3>Заявка принята</h3><p>Демо-версия: в рабочем сайте перезвонит администратор.</p></div><span class="muted" style="font-size:12px">Туры и мероприятия: <b class="num" style="color:var(--fg)">+7 932 618-09-64</b></span>`;
    $$('[data-tseg]').forEach(b => b.addEventListener('click', () => { tDouble = b.dataset.tseg==='2'; renderBuy(); }));
    $$('[data-tq]').forEach(b => b.addEventListener('click', () => { tQty = Math.max(1, Math.min(10, tQty + (+b.dataset.tq))); renderBuy(); }));
    $('#tbGo').addEventListener('click', () => { $('#tbDone').classList.add('on'); $('#tbGo').hidden = true; });
    $('#tourOther').innerHTML = Object.entries(TOURS).filter(([k]) => k!==tId).map(([k,o]) => `<a class="card wide" href="#tour-${k}"><div class="ph">${img(o.img, o.name)}<span class="badge">${o.dur}</span></div><h3>${o.name}</h3><p class="meta">${o.km} · уровень ${o.level} · дети ${o.kids}</p><span style="font-weight:600;font-size:14px">${o.price2 ? fmtR(o.price) + ' · ' + fmtR(o.price2) + ' двухместный' : 'от ' + fmtR(o.price) + ' за квадроцикл'}</span></a>`).join('');
    renderBuy();
  }
  fillTour('talkov');
  // главная: первый экран
  const HLAYS = [
    ['Поиск дат','фото и строка бронирования'],
    ['Редакционный','заголовок, поиск и сезоны'],
    ['Что планируете?','четыре сценария'],
    ['Акция','промо Нового года с отсчётом'],
    ['Сезоны','слайдер с поиском'],
    ['Для мероприятий','быстрая заявка на праздник']
  ];
  function placeSearch(){ const slot = document.querySelector('[data-page="home"] > .lay:not([hidden]) [data-hs-slot]'), f = $('#heroSearch'); if (slot && f && f.parentElement !== slot){ closePops(); slot.appendChild(f); } }
  const H5 = [
    {img:'index-04', s:'Зима', t:'Зима в сосновом бору', d:'Снег, тишина и горячий чай у камина в ресторане «Лесной»'},
    {img:'index-11', s:'Лето', t:'Лето среди сосен', d:'Гамаки, велосипеды и квадроциклы до Тальков камня'},
    {img:'events-38', s:'Осень', t:'Осенние туманы', d:'Прогулки по лесу, а после — сауна и ужин'},
    {img:'index-09', s:'Вечер', t:'Вечера в огнях', d:'Гирлянды над дорожками и ужин на террасе'}
  ];
  let h5i = 0, h5t = 0;
  $('#h5sl').innerHTML = H5.map((x,i) => `<img src="img/${x.img}.jpg" alt=""${i?' loading="lazy"':' class="on"'}>`).join('');
  $('#h5tabs').innerHTML = H5.map((x,i) => `<button type="button" role="tab" data-h5="${i}" aria-selected="${!i}">${x.s}<i></i></button>`).join('');
  function h5show(i){
    h5i = (i + H5.length) % H5.length; h5t = Date.now();
    $$('#h5sl img').forEach((im,j) => im.classList.toggle('on', j===h5i));
    $$('#h5tabs [data-h5]').forEach((b,j) => { b.setAttribute('aria-selected', String(j===h5i)); const n = b.querySelector('i'); n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; });
    const t = $('#h5ttl'); t.classList.add('sw');
    setTimeout(() => { t.innerHTML = `<h1>${H5[h5i].t}</h1><p class="sub">${H5[h5i].d}</p>`; t.classList.remove('sw'); }, t.innerHTML ? 250 : 0);
  }
  h5show(0);
  $('#h5tabs').addEventListener('click', e => { const b = e.target.closest('[data-h5]'); if (b) h5show(+b.dataset.h5); });
  const h5el = $('#h5'); let h5hover = false;
  h5el.addEventListener('mouseenter', () => { h5hover = true; h5el.classList.add('paused'); });
  h5el.addEventListener('mouseleave', () => { h5hover = false; h5el.classList.remove('paused'); h5t = Date.now(); });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  setInterval(() => { if (reduce || h5hover || !h5el.offsetParent || !$('#hs-pop').hidden) return; if (Date.now() - h5t > 6000) h5show(h5i + 1); }, 400);
  // отсчёт до Нового года
  function tickCd(){ const ms = Math.max(0, new Date(2026, 11, 31, 18, 0) - new Date()), m = Math.floor(ms/60000); $('#cd-d').textContent = Math.floor(m/1440); $('#cd-h').textContent = Math.floor(m%1440/60); $('#cd-m').textContent = m%60; }
  tickCd(); setInterval(tickCd, 30000);
  $('#h6fmt').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('#h6fmt .chip').forEach(c => c.setAttribute('aria-pressed', String(c===b))); });
  // ===== Новый год =====
  const NYP = {
    '31 декабря':[['16:00','Заезд и заселение','Прогулки по зимнему лесу, рождественская ярмарка'],['18:00–19:00','Приветственный фуршет','В ресторане «Лесной»'],['19:00–00:00','Праздник для детей','Дед Мороз и Снегурочка, подарки, игры, мастер-классы, детский фуршет'],['21:30–22:00','Welcome для взрослых','В образах славянской мифологии'],['22:00–00:00','Новогодняя программа','Ведущий, вокал, праздничный банкет',1],['00:00–04:00','Встреча Нового года','И продолжение гуляний',1]],
    '1 января':[['9:30–12:00','Праздничный завтрак','С игристым и ухой',1],['10:00–22:00','Программа для детей','Творческие и развлекательные занятия с аниматорами'],['до 19:00','Свободное время','Прогулки по лесу, прокат коньков, лыж и бубликов'],['19:00–21:00','Музыкальный вечер','В ресторане «Лесной»']],
    '2 января':[['8:30–11:00','Завтрак','Шведский стол'],['14:00','Выезд','Завершение тура']]
  };
  let nyDay = '31 декабря';
  const NYD = {'31 декабря':['31','дек','Заезд и новогодняя ночь','чт'], '1 января':['1','янв','Праздничный день','пт'], '2 января':['2','янв','Завтрак и выезд','сб']};
  function renderNy(){
    $('#nyTabs').innerHTML = Object.keys(NYP).map(d => { const [n,m,t,w] = NYD[d]; return `<button type="button" class="ny-day" role="tab" data-nyd="${d}" aria-selected="${d===nyDay}"><div class="dn">${n}<small>${m}</small></div><div><b>${t}</b><span>${w} · ${NYP[d].length} ${plural(NYP[d].length,'событие','события','событий')}</span></div></button>`; }).join('');
    $('#nyProg').innerHTML = NYP[nyDay].map(([t,h,s,star]) => { const [a,b] = t.split('–'); return `<li${star?' class="star"':''}><time>${a}${b?`<small>до ${b}</small>`:''}</time><i class="dot" aria-hidden="true"></i><div class="card-t">${star?'<span class="lbl">Главное</span>':''}<b>${h}</b><span>${s}</span></div></li>`; }).join('');
  }
  $('#nyTabs').addEventListener('click', e => { const b = e.target.closest('[data-nyd]'); if (b) { nyDay = b.dataset.nyd; renderNy(); } });
  renderNy();
  $$('[data-nyp]').forEach(b => b.addEventListener('click', () => { $('#ny-r').value = b.dataset.nyp; document.getElementById('newyear-form').scrollIntoView({behavior:'smooth', block:'start'}); setTimeout(() => $('#ny-n').focus({preventScroll:true}), 500); }));
  function tickNy(){ const ms = Math.max(0, new Date(2026, 11, 31, 18, 0) - new Date()), m = Math.floor(ms/60000); $('#ny-d').textContent = Math.floor(m/1440); $('#ny-h').textContent = Math.floor(m%1440/60); $('#ny-m').textContent = m%60; }
  tickNy(); setInterval(tickNy, 30000);
  // меню «Залы»
  const dd = document.querySelector('#navDd') || document.createElement('div'), ddBtn = dd.querySelector('.dd-btn') || document.createElement('button');
  const ddSet = o => { dd.classList.toggle('open', o); ddBtn.setAttribute('aria-expanded', String(o)); };
  ddBtn.addEventListener('click', e => { e.stopPropagation(); ddSet(!dd.classList.contains('open')); });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) ddSet(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') ddSet(false); });
  dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget)) ddSet(false); });
  window.addEventListener('hashchange', () => ddSet(false));
  // общий переключатель видов
  const LAYSETS = {home: HLAYS, stay: LAYS, restaurant: RLAYS, events: EVLAYS, eventitem: ELAYS};
  const curPage = () => { const p = document.querySelector('section.page.on'); return p ? p.dataset.page : ''; };
  const layOf = {};
  Object.keys(LAYSETS).forEach(k => { let v = 1; try { v = +localStorage.getItem('les-lay-' + k) || (k==='stay' ? +localStorage.getItem('les-stay-lay') || 1 : 1); } catch (e) {} layOf[k] = v; });
  function applyLay(k, n, scroll){
    const set = LAYSETS[k]; if (!set) return;
    const v = ((n - 1 + set.length) % set.length) + 1; layOf[k] = v;
    $$(`[data-page="${k}"] > .lay`).forEach(l => l.hidden = +l.dataset.lay !== v);
    if (k === 'home') placeSearch();
    try { localStorage.setItem('les-lay-' + k, v); } catch (e) {}
    if (k === curPage()) syncSwitcher();
    if (scroll) window.scrollTo(0,0);
  }
  function syncSwitcher(){
    const k = curPage(), set = LAYSETS[k];
    $('#vsw').hidden = !set; if (!set) { $('#vswList').hidden = true; return; }
    $('#vswList').innerHTML = set.map(([n,d],i) => `<button type="button" data-lay-pick="${i+1}" aria-current="${layOf[k]===i+1}"><b>${i+1}</b><span>${n}<small>${d}</small></span></button>`).join('');
    $('#vswName').textContent = 'Вид ' + layOf[k] + ' · ' + set[layOf[k]-1][0];
  }
  $('#vswBtn').addEventListener('click', () => { const l = $('#vswList'); l.hidden = !l.hidden; $('#vswBtn').setAttribute('aria-expanded', String(!l.hidden)); });
  $('#vswList').addEventListener('click', e => { const b = e.target.closest('[data-lay-pick]'); if (!b) return; applyLay(curPage(), +b.dataset.layPick, true); $('#vswList').hidden = true; $('#vswBtn').setAttribute('aria-expanded','false'); });
  $('#vswPrev').addEventListener('click', () => applyLay(curPage(), layOf[curPage()] - 1, true));
  $('#vswNext').addEventListener('click', () => applyLay(curPage(), layOf[curPage()] + 1, true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#vswList').hidden = true; $('#vswBtn').setAttribute('aria-expanded','false'); } });
  $$('[data-goto-lay]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); applyLay(curPage(), +a.dataset.gotoLay, true); }));
  Object.keys(LAYSETS).forEach(k => applyLay(k, layOf[k], false));
  window.addEventListener('hashchange', syncSwitcher);
  refreshTrig('hs'); route();
  syncSwitcher();
})();
