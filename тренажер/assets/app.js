'use strict';
const DATA=COURSE_DATA;
const {topics,blocks,exams,samples,terms}=DATA;
const main=document.getElementById('main'),dialog=document.getElementById('dialog'),tip=document.getElementById('tip');
const KEY='venture-notes.te26.v1';
let db;try{db=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch{db={}}
db.lessons??={};db.practice??={};db.exams??={};db.history??={};db.days??={};db.hover??=true;
let storageError=false,noticeTimeout,prevPath='',wordTarget=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch{if(!storageError){storageError=true;toast('В этом браузере не удалось сохранить прогресс.')}}}
function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.hidden=false;clearTimeout(noticeTimeout);noticeTimeout=setTimeout(()=>el.hidden=true,2900)}
const esc=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const termMap=new Map(Object.entries(terms));const phraseMax=Math.max(1,...Object.keys(terms).map(k=>k.split(' ').length));
function normal(s){return s.toLowerCase().replace(/[’‘]/g,"'").replace(/[‐‑–]/g,'-')}
function lookup(s){const w=normal(s);return termMap.get(w)||termMap.get(w.replace(/'s$/,''))||termMap.get(w.replace(/ies$/,'y'))||termMap.get(w.replace(/s$/,''))||termMap.get(w.replace(/ed$/,'e'))||termMap.get(w.replace(/ed$/,''))||termMap.get(w.replace(/ing$/,'e'))||termMap.get(w.replace(/ing$/,''))}
function tr(pair){if(!pair)return '';const [en,ru]=pair;const a=en.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*|[^A-Za-z]+/g)||[];let out='';
for(let i=0;i<a.length;i++){if(!/^[A-Za-z]/.test(a[i])){out+=esc(a[i]);continue}let matched='',phrase='';for(let j=i+2;j<a.length&&j<=i+2*(phraseMax-1)&&/^\s+$/.test(a[j-1])&&/^[A-Za-z]/.test(a[j]);j+=2){const candidate=a.slice(i,j+1).join('');if(termMap.has(normal(candidate))){matched=candidate;phrase=termMap.get(normal(candidate))}}
const special={IT:'информационные технологии; ИТ-отдел',VC:'венчурный капитал; венчурный инвестор',US:'США',AI:'искусственный интеллект',PMF:'соответствие продукта рынку',PoC:'подтверждение технической осуществимости'};const local=special[a[i]]||lookup(a[i]);out+=`<span lang="en" class="word" data-word="${esc(local||'')}" data-context="${esc(matched?matched+' — '+phrase:(!local?ru:''))}">${esc(a[i])}</span>`;}return out}
function sf(name) {
 return `<img class="sf" src="./assets/sf/${esc(name)}.png" alt="" aria-hidden="true">`;
}
const originalFiles = {
  "L1": {
    "file": "TE26 L1 Introduction.pdf",
    "label": "Лекция 1. Введение"
  },
  "L2": {
    "file": "TE26 L2 on ideas and opportunities.pdf",
    "label": "Лекция 2. Идеи и возможности"
  },
  "L3": {
    "file": "TE26 L3 on validating problems.pdf",
    "label": "Лекция 3. Проверка проблемы"
  },
  "L4": {
    "file": "TE26 L4 on problem statement.pdf",
    "label": "Лекция 4. Формулировка проблемы"
  },
  "L5": {
    "file": "TE26 L5 on startups and business models.pdf",
    "label": "Лекция 5. Стартапы и бизнес-модели"
  },
  "L6": {
    "file": "TE26 L6 on experimentation, MVPs and learning.pdf",
    "label": "Лекция 6. Эксперименты и MVP"
  },
  "L7": {
    "file": "TE26 L7 on chasm and beachhead market.pdf",
    "label": "Лекция 7. Первый рынок и принятие технологий"
  },
  "L8": {
    "file": "TE26 L8 on startups funding.pdf",
    "label": "Лекция 8. Финансирование"
  },
  "L1b": {
    "file": "TE26 L1b Assessment - what, when  how.pdf",
    "label": "Правила оценивания и экзамена"
  },
  "The Mom Test": {
    "file": "The Mom Test byRobFitz.pdf",
    "label": "Роб Фицпатрик. Спроси маму"
  },
  "Zero to One": {
    "file": "From Zero to One - Book.pdf",
    "label": "Питер Тиль и Блейк Мастерс. От нуля к единице"
  },
  "Coali et al.": {
    "file": "Coali et al. (2024). A scientific approach to decision-making Key tools and design principles. Journal of Business Venturing Design.pdf",
    "label": "Коали и соавторы. Научный подход к решениям"
  },
  "Blank": {
    "file": "Blank, S. (2013) Why the Lean Startup Changes Everything, HBR.pdf",
    "label": "Стив Бланк. Бережливый стартап"
  }
};
function fileHref(name){ return '../Материалы/'+encodeURIComponent(name); }
function sourcePages(value){
 const parts=value.split(/(?=L1b\b|L[1-8]\b|The Mom Test|Zero to One|Coali et al\.|Blank)/g);
 return parts.map(part=>{
  const id=Object.keys(originalFiles).find(k=>part.startsWith(k) && !/[a-zA-Z0-9]/.test(part.charAt(k.length)));
  const readable=part.replace(/\bL(\d+)/g,'Лекция $1').replace(/The Mom Test/g,'«Спроси маму»').replace(/Zero to One/g,'«От нуля к единице»').replace(/Coali et al\./g,'Коали и соавторы').replace(/Blank/g,'Бланк').replace(/(?:PDF )?pp?\./g,'с.').replace(/ch\./g,'гл.').replace(/and conclusion/g,'и заключение');
  if(!id)return esc(readable);
  const page=part.match(/pp?\.\s*(\d+)/);
  const href=fileHref(originalFiles[id].file)+(page?'#page='+page[1]:'');
  return `<a class="source-link" href="${esc(href)}" target="_blank" rel="noopener">${esc(readable.trim().replace(/[;·]$/,'').trim())}</a>`;
 }).join(' · ');
}
function lessonSources(lesson) {
  const links = lesson.pages ? [sourcePages(lesson.pages)] : [];
  for (const {label, url} of lesson.sources || []) {
    if (typeof label !== 'string' || typeof url !== 'string' || !/^https?:\/\//i.test(url)) continue;
    links.push(`<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`);
  }
  return links.length ? `<div class="source">Источники · ${links.join(' · ')}</div>` : '';
}
function ru(text,label='Показать перевод'){return `<details class="translation" ${db.showTranslation?'open':''}><summary>${label}</summary><div lang="ru">${esc(text)}</div></details>`}
function btn(path,label,style='btn'){return `<a class="${style}" href="#${path}">${esc(label)}</a>`}
function action(value,label,style='btn',attrs=''){return `<button type="button" class="${style}" data-action="${esc(value)}" ${attrs}>${esc(label)}</button>`}
function header(title,desc='',right=''){return `<div class="page-head"><div><h1>${esc(title)}</h1>${desc?`<p class="muted">${esc(desc)}</p>`:''}</div>${right}</div>`}
const short=['Технологии и изменения','Идеи и возможности','Интервью с пользователями','Формулировка проблемы','Бизнес-модели стартапов','MVP и эксперименты','Принятие технологий и первый рынок','Финансирование стартапов'];
const allTopics = [...topics, ...DATA.readings];
const readingForTopic = {2:12, 3:9, 5:10, 6:11};
const units = new Map(allTopics.map(unit => [unit.id, unit]));
const sets = {};
for (const unit of allTopics) {
  sets['t'+unit.id] = {title: short[unit.id-1] || unit.title[1], kind: 'Практика по теме', quiz: unit.quiz, cases: unit.cases};
}
blocks.forEach((block, i) => { sets['b'+(i+1)] = {...block, title:'Проверка тем '+(2*i+1)+' и '+(2*i+2), kind:'Проверка блока'}; });
exams.forEach((exam, i) => { sets['e'+(i+1)] = {...exam, title:'Пробник '+(i+1), kind:'Пробный экзамен'}; });
sets.sample = {title:'Шесть вопросов из примера экзамена', kind:'Пример экзамена', quiz:samples, cases:[]};

function items(set){return [...set.quiz,...set.cases]}
function tabPath(){return location.hash.slice(1).split('/').filter(Boolean)}
function push(path){const hash='#'+path;if(location.hash===hash)render();else location.hash=hash}
function entry(path,title,sub,icon='book',end='Открыть'){return `<a class="entry" href="#${path}"><div class="left"><span class="iconbox" style="--tint:#edf1fc;--accent:#3757b7" aria-hidden="true">${sf(icon)}</span><div><strong>${esc(title)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</div></div><span class="text-link">${esc(end)}</span></a>`}

const pathway = [];
for (const topic of topics) {
  const section = topic.id;
  for (const id of [section, readingForTopic[section]].filter(Boolean)) {
    const unit = units.get(id);
    unit.lessons.forEach((lesson, j) => pathway.push({
      key: 'topic/'+id+'/'+j, section, unit: id, index: j, title: lesson.title[1], type:'lesson'
    }));
  }
  pathway.push({key:'t'+section, section, title:'Практика по теме', type:'practice'});
  if (section % 2 === 0) {
    const key = 'b'+section/2;
    pathway.push({key, section, title:sets[key].title, type:'practice'});
  }
}
exams.forEach((_, i) => pathway.push({key:'e'+(i+1), section:9+i, title:'Пробник '+(i+1), type:'exam'}));
const stepByKey = new Map(pathway.map(step => [step.key, step]));

// Older versions kept the active question inside the lesson page.
if (!Object.hasOwn(db,'lessonTest')) {
  const saved = stepByKey.get(db.pathStep) || (Array.isArray(db.lastReading) && stepByKey.get('topic/'+db.lastReading.join('/')));
  const key = saved?.type === 'lesson' && saved.unit+'-'+saved.index;
  const progress = key && db.lessonChecks?.[key];
  if (progress && !progress.finished && !db.lessons[key] && (progress.page>0 || Object.hasOwn(progress.answers || {},0))) {
    db.lessonTest = key;
    save();
  }
}

function practicePending(key, i) {
  const question = items(sets[key])[i], answer = attempt(key, i);
  return !(question.correct ? answer.checked : answer.reviewed);
}
function firstPending(key) {
  return items(sets[key]).findIndex((_, i) => practicePending(key, i));
}
function practicePath(key) {
  const i = firstPending(key);
  if (i < 0) return 'summary/'+key;
  const last = db.practicePages?.[key];
  const page = Number.isInteger(last) && last >= 0 && last < items(sets[key]).length && practicePending(key,last) ? last : i;
  return 'run/'+key+'/'+page;
}
function stepDone(step) {
  if (step.type === 'lesson') return !!db.lessons[step.unit+'-'+step.index];
  if (step.type === 'exam') return db.exams[step.key]?.status === 'submitted' && score(step.key).completed;
  return firstPending(step.key) < 0;
}
function stepPath(step) {
  if (step.type === 'lesson') {
    const key = step.unit+'-'+step.index;
    return db.lessonTest === key && !stepDone(step) ? 'test/'+step.unit+'/'+step.index : step.key;
  }
  if (step.type === 'practice') return practicePath(step.key);
  const rec = db.exams[step.key];
  return rec?.status === 'active' ? 'run/'+step.key+'/'+(rec.page || 0) : 'exam/'+step.key;
}
function nextStep(step) {
  const index = pathway.indexOf(step);
  return pathway.slice(index+1).find(s => !stepDone(s)) ||
    pathway.slice(0,index).find(s => !stepDone(s));
}
function rememberStep(key) {
  const step = stepByKey.get(key);
  if (step && !stepDone(step) && db.pathStep !== key) {
    db.pathStep = key;
    save();
  }
}
function resumeStep() {
  const active = pathway.find(s => s.type === 'exam' && db.exams[s.key]?.status === 'active');
  if (active) return active;
  const saved = stepByKey.get(db.pathStep);
  if (saved) return stepDone(saved) ? nextStep(saved) : saved;
  // Earlier versions stored the last open lesson and practice answers separately.
  const previous = Array.isArray(db.lastReading) && stepByKey.get('topic/'+db.lastReading.join('/'));
  if (previous && !stepDone(previous)) return previous;
  const partial = Object.keys(db.practice).reverse().find(k => stepByKey.has(k) && firstPending(k)>=0 && Object.keys(db.practice[k]).length);
  if (partial) return stepByKey.get(partial);
  const submitted = pathway.find(s => s.type === 'exam' && db.exams[s.key]?.status === 'submitted' && !stepDone(s));
  if (submitted) return submitted;
  if (previous) return nextStep(previous);
  const firstDay = pathway.find(s => !db.days[s.section] && !stepDone(s));
  return firstDay || pathway.find(s => !stepDone(s));
}
function stepDescription(step) {
  if (step.type === 'exam') return 'День '+step.section+' · Пробный экзамен · 90 минут';
  if (step.type === 'practice') return 'Тема '+step.section+' · '+short[step.section-1];
  const context = step.unit>8 ? 'Чтение · '+units.get(step.unit).title[1] : 'Тема '+step.section+' · '+short[step.section-1];
  return context+' · Урок '+(step.index+1)+' из '+units.get(step.unit).lessons.length;
}
function nextButton(step) {
  const next = nextStep(step);
  return next ? btn(stepPath(next), 'Дальше · '+next.title) : btn('desk','Завершить подготовку');
}
function homeLink(){return '<a class="plan-back" href="#desk">‹ План подготовки</a>'}

function outlineGroup(section, current, open=false) {
  const group = pathway.filter(s => s.section === section);
  const done = group.filter(stepDone).length;
  const title = short[section-1] || group[0].title;
  let previousUnit;
  const rows = group.map(s => {
    const showUnit = s.type === 'lesson' && s.unit !== previousUnit;
    previousUnit = s.unit;
    const label = s.type === 'lesson' ? String(s.index+1)+'. '+s.title : s.title;
    const active = current?.key === s.key;
    const done = stepDone(s);
    return (showUnit ? `<li class="syllabus-label">${s.unit>8?'Чтение · '+esc(units.get(s.unit).title[1]):'Уроки'}</li>` : '')+
      `<li><a href="#${stepPath(s)}" class="outline-link${active?' current':''}"><span>${esc(label)}</span><span class="outline-state">${done?'Пройдено':active?'Текущий шаг':'›'}</span></a></li>`;
  }).join('');
  return `<details class="path-group" ${open?'open':''}><summary><span class="path-number">${section<=8?String(section).padStart(2,'0'):sf('clock')}</span><span class="path-title">День ${section} · ${esc(title)}</span><small>${done} / ${group.length}</small></summary><ol>${rows}</ol></details>`;
}

function desk(view='',focusSection=0) {
  const current = resumeStep();
  const complete = pathway.filter(stepDone).length;
  const started = complete || db.pathStep || db.lastReading || Object.keys(db.practice).length || Object.keys(db.exams).length;
  let nextLabel = 'Посмотреть последний результат';
  if (current?.type === 'lesson') {
    nextLabel = started ? 'Продолжить урок' : 'Начать первый урок';
    if (stepPath(current).startsWith('test/')) nextLabel = 'Продолжить тест по уроку';
  }
  if (current?.type === 'practice') nextLabel = 'Перейти к заданиям';
  if (current?.type === 'exam') {
    const status = db.exams[current.key]?.status;
    nextLabel = status === 'active' ? 'Продолжить пробник' : status === 'submitted' ? 'Оценить письменные ответы' : 'Перейти к пробнику';
  }
  const nextPath = current ? stepPath(current) : 'result/e'+exams.length;
  const subtitle = current ? stepDescription(current) : 'Все темы и оба пробника пройдены';
  const sections = [...new Set(pathway.map(s => s.section))];
  const extraOpen = ['practice','readings','review'].includes(view);
  return `<div class="learning-home"><div class="home-heading"><h1>Технологическое предпринимательство</h1></div>
    <section class="continue-card"><div class="continue-copy"><p class="eyebrow">${esc(subtitle)}</p><h2>${esc(current?.title || 'Подготовка завершена')}</h2>${btn(nextPath,nextLabel,'light')}</div>
    <div class="course-progress"><p>Пройдено шагов <strong>${complete} из ${pathway.length}</strong></p><progress value="${complete}" max="${pathway.length}" aria-label="Прогресс подготовки"></progress></div></section>
    <section class="syllabus"><h2>Как проходить курс</h2><p class="muted">План рассчитан на 10 дней, ориентир — 15 часов. В первые восемь дней проходи по одной теме. После каждого урока ответь на три вопроса, в конце темы закрепи материал на практике. После каждой пары тем — общая проверка. Последние два дня отведены на пробники.</p>
    <details class="support-panel" ${focusSection || view==='exams'?'open':''}><summary>План подготовки</summary>
    <div class="path-groups">${sections.map(n => outlineGroup(n,current,n===(focusSection || current?.section) || (view==='exams' && n>8))).join('')}</div></details></section>
    <details class="support-panel" ${extraOpen?'open':''}><summary>Материалы курса и дополнительная практика</summary>${supportMaterials(view)}</details></div>`;
}

function supportMaterials(view) {
  const books = DATA.readings.map(t => `<li><a class="text-link" href="#${practicePath('t'+t.id)}">${esc(t.title[1])}</a></li>`).join('');
  const web = topics.map(t => {
    const refs = DATA.resources.filter(r => r.topic === t.id);
    return refs.length ? `<details class="review"><summary>Тема ${t.id} · ${esc(short[t.id-1])}</summary><ul>${refs.map(r=>`<li><a class="text-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.ruLabel)}</a></li>`).join('')}</ul></details>` : '';
  }).join('');
  return `<div class="support-body"><section class="exam-format"><h3>Как устроен экзамен</h3><p>90 минут, максимум 50 баллов. Обязательный порог — 17,5 балла. В тестовой части проверяют знание понятий. В открытых вопросах нужно разобрать ситуацию и обосновать рекомендацию на английском.</p><p>Половину оценки открытого ответа даёт полнота, связность и качество анализа. Вторую половину — уместные факты, понятия курса и примеры.</p><a class="source-link" href="${fileHref(originalFiles.L1b.file)}#page=6" target="_blank" rel="noopener">Правила курса · с. 6–7</a></section><div class="rowlist">${entry(practicePath('sample'),'Разобрать шесть вопросов из примера экзамена','','checklist','')}${entry('review','Работа над ошибками','Вопросов для повтора: '+(pendingWrong().length+lessonMistakes().length),'arrow.counterclockwise','')}</div>
    <details class="review" ${view==='practice'?'open':''}><summary>Дополнительные задания по книгам и статьям</summary><ul>${books}</ul></details>
    <details class="review" ${view==='readings'?'open':''}><summary>Исходные лекции, книги и правила экзамена</summary><ul>${Object.values(originalFiles).map(({file,label})=>`<li><a class="text-link" target="_blank" rel="noopener" href="${esc(fileHref(file))}">${esc(label)}</a></li>`).join('')}<li><a class="text-link" href="${fileHref('Пример экзамена — 6 вопросов.txt')}" target="_blank" rel="noopener">Пример экзамена · оригинал</a></li></ul></details>
    <details class="review"><summary>Статьи и видео из слайдов</summary>${web}</details></div>`;
}

function correct(q,sel=[]){return Array.isArray(sel)&&q.correct.length===sel.length&&q.correct.every(x=>sel.includes(x))}
function attempt(setKey,index){const store=setKey[0]==='e'?db.exams[setKey]?.answers:db.practice[setKey];return store?.[index]||{}}
function writeAttempt(key,num,change){const store=key.startsWith('e')?db.exams[key]?.answers:(db.practice[key]??={});if(!store)return;store[num]={...store[num],...change};save()}
function attemptedCount(key){return items(sets[key]).filter((q,i)=>{const a=attempt(key,i);return q.correct?a.checked:a.reviewed}).length}
function pendingWrong(){const out=[];for(const [k,s] of Object.entries(sets)){if(k.startsWith('e')&&db.exams[k]?.status!=='submitted')continue;s.quiz.forEach((q,i)=>{const a=attempt(k,i);if((a.checked||k.startsWith('e')&&a.sel?.length)&&!correct(q,a.sel))out.push([k,i,q])})}return out}
function lessonProgress(key) {
  db.lessonChecks ??= {};
  return db.lessonChecks[key] ??= {answers:{}, page:0, finished:false};
}
function lessonQuestion(key, slot) {
  const section=DATA.lessonChecks[key];
  return slot==='inline' ? section.inline : section.final[Number(slot)];
}
function questionPanel(key, slot) {
  const progress=lessonProgress(key), q=lessonQuestion(key,slot);
  const a=progress.answers[slot] || {sel:[]};
  const multi=q.correct.length>1, letters='ABCDE';
  const options=q.options.map((pair,i)=>{
    const selected=a.sel.includes(i);
    const feedbackClass=a.checked ? (q.correct.includes(i)?'right':selected?'wrong':'') : '';
    return `<label class="pick ${feedbackClass}"><input type="${multi?'checkbox':'radio'}" name="check-${key}-${slot}" data-lselect="${i}" ${selected?'checked':''} ${a.checked?'disabled':''}><span class="letter">${letters[i]}.</span><span>${tr(pair)}</span></label>`;
  }).join('');
  const translation=ru([q.stem[1],...q.options.map((p,i)=>letters[i]+'. '+p[1])].join('\n\n'),'Перевод вопроса и вариантов');
  const more=Number(slot)<DATA.lessonChecks[key].final.length-1;
  const button=a.checked?(slot==='inline'?`<button class="ghost" data-lcmd="retry">Ответить ещё раз</button>`:`<button class="btn" data-lcmd="next">${more?'Следующий вопрос':'Посмотреть результат'}</button>`):`<button class="btn" data-lcmd="check" ${a.sel.length?'':'disabled'}>Проверить ответ</button>`;
  return `<div data-lslot="${slot}"><fieldset class="qfield"><legend>${tr(q.stem)}</legend><p class="qhint">${multi?'Выбери все подходящие варианты.':'Выбери один вариант.'}</p>${options}</fieldset>${translation}${a.checked?mcFeedback(q,a):''}<div class="qactions">${button}</div></div>`;
}
function finalContent(key) {
  const state=lessonProgress(key), qs=DATA.lessonChecks[key].final;
  const step = stepByKey.get('topic/'+key.replace('-','/'));
  if(state.finished) {
    const score=qs.filter((q,i)=>correct(q,state.answers[i]?.sel)).length;
    return `<h2 tabindex="-1" data-lesson-focus>Результат урока</h2><p class="lesson-score"><strong>${score} из ${qs.length}</strong> верных ответов</p><div class="qactions">${nextButton(step)}</div><details class="review"><summary>Разбор ответов</summary>${qs.map((q,i)=>`<details class="review"><summary>${sf(correct(q,state.answers[i]?.sel)?'checkmark.circle.fill':'xmark.circle.fill')} Вопрос ${i+1} · ${correct(q,state.answers[i]?.sel)?'верно':'есть ошибка'}</summary><p>${tr(q.stem)}</p>${ru(q.stem[1])}<p>Твой ответ · ${(state.answers[i]?.sel||[]).map(k=>String.fromCharCode(65+k)).join(', ')}</p>${q.options.map((p,k)=>`<p>${String.fromCharCode(65+k)}. ${tr(p)}</p>`).join('')}${ru(q.options.map((p,k)=>String.fromCharCode(65+k)+'. '+p[1]).join('\n'),'Перевод вариантов')}${mcFeedback(q,state.answers[i])}</details>`).join('')}<button class="ghost" data-lcmd="restart">Пройти итоговый тест ещё раз</button></details>`;
  }
  return `<div class="lesson-section-title">${sf('checklist')}<span>Итоговый тест по уроку</span></div><div class="test-progress" aria-label="Ход теста">${qs.map((_,i)=>`<span class="${i<=state.page?'on':''}"></span>`).join('')}</div><h2 class="test-heading" tabindex="-1" data-lesson-focus>Вопрос ${state.page+1} из ${qs.length}</h2>${questionPanel(key,String(state.page))}`;
}
function lessonTest(n,j) {
  const unit = units.get(n), key = n+'-'+j, step = stepByKey.get('topic/'+n+'/'+j);
  if (!DATA.lessonChecks[key]) return lesson(n,j);
  rememberStep(step.key);
  if (db.lessonTest !== key) { db.lessonTest = key; save(); }
  return `<div class="study-page"><a class="plan-back" href="#${step.key}">‹ Вернуться к уроку</a>
    ${header(unit.lessons[j].title[1],stepDescription(step))}
    <article class="practicebox" data-unit-key="${key}"><section data-final-panel>${finalContent(key)}</section></article></div>`;
}
function lesson(n,j) {
  const t = units.get(n), l = t.lessons[j], key = n+'-'+j, step = stepByKey.get('topic/'+n+'/'+j);
  if(db.lastReading?.join('-')!==key || db.lessonTest===key){
    db.lastReading=[n,j];
    if(db.lessonTest===key) db.lessonTest=null;
    save();
  }
  rememberStep(step.key);
  const parts = l.body.map(p => `<div class="reading"><p lang="en">${tr(p)}</p>${ru(p[1])}</div>`);
  const figure = typeof lessonFigure === 'function' ? lessonFigure(n, j, l) : '';
  const selfCheck = typeof lessonCheck === 'function' ? lessonCheck(l) : '';
  const bank = DATA.lessonChecks[key];
  const next = nextStep(step);
  const completed = !!db.lessons[key];
  const testPath = 'test/'+n+'/'+j;
  const quiz = bank ? `<details class="supplementary-quiz"><summary>Дополнительный вопрос для тренировки</summary>
    <section class="lesson-inline"><div data-inline-panel>${questionPanel(key,'inline')}</div></section></details>` : '';
  const continueAction = bank && !completed ? btn(testPath,'Перейти к тесту') :
    action('complete:'+n+':'+j,completed?'Продолжить':'Завершить урок и продолжить');
  return `<div class="study-page">${homeLink()}<article class="reader lesson-reader" data-unit-key="${key}">
    <div class="lesson-meta"><span>${esc(stepDescription(step))}</span></div>
    <h1>${esc(l.title[1])}</h1><p class="english-title" lang="en">${tr(l.title)}</p>
    ${parts[0]}${figure}${parts.slice(1).join('')}
    <aside class="example"><strong>Пример</strong><p lang="en">${tr(l.example)}</p>${ru(l.example[1],'Перевод примера')}</aside>
    ${selfCheck}${lessonSources(l)}${quiz}
    ${bank && completed ? btn(testPath,'Открыть тест по пройденному уроку','text-link') : ''}
    <div class="lesson-next"><div><small>Дальше по плану</small><span>${bank && !completed?'Итоговый тест · '+bank.final.length+' вопроса':esc(next?.title || 'Итоги подготовки')}</span></div>
    ${continueAction}</div></article></div>`;
}

document.addEventListener('change',ev=>{
  const input=ev.target.closest('[data-lselect]');
  if(!input)return;
  const panel=input.closest('[data-lslot]'), slot=panel.dataset.lslot;
  const state=lessonProgress(input.closest('[data-unit-key]').dataset.unitKey);
  if(state.answers[slot]?.checked)return;
  const sel=Array.from(panel.querySelectorAll('[data-lselect]:checked'),el=>Number(el.dataset.lselect));
  state.answers[slot]={sel,checked:false};
  panel.querySelector('[data-lcmd="check"]').disabled=!sel.length;
  save();
});
document.addEventListener('click',ev=>{
  const button=ev.target.closest('[data-lcmd]');
  if(!button)return;
  const unit=button.closest('[data-unit-key]'), key=unit.dataset.unitKey;
  const state=lessonProgress(key), slot=button.closest('[data-lslot]')?.dataset.lslot;
  const cmd=button.dataset.lcmd, a=state.answers[slot], qs=DATA.lessonChecks[key].final;
  if(cmd==='check'&&a?.sel.length){
    a.checked=true;
  }
  else if(cmd==='retry'&&slot==='inline')delete state.answers.inline;
  else if(cmd==='next'&&a?.checked) {
    if(state.page<qs.length-1)state.page++;
    else {
      state.finished=true;
      db.lessons[key]=true;
    }
  } else if(cmd==='restart') {
    qs.forEach((_,i)=>delete state.answers[i]);
    state.page=0;state.finished=false;
  } else return;
  save();
  const inline=slot==='inline', panel=unit.querySelector(inline?'[data-inline-panel]':'[data-final-panel]');
  const openPrompt=!!panel.querySelector('[data-lslot] > .translation[open]');
  panel.innerHTML=inline?questionPanel(key,'inline'):finalContent(key);
  if(openPrompt&&cmd==='check')panel.querySelector('[data-lslot] > .translation').open=true;
  const focus=cmd==='check'?panel.querySelector('.feedback'):panel.querySelector('[data-lesson-focus], legend');
  if(focus){focus.tabIndex=-1;focus.focus({preventScroll:true});focus.scrollIntoView({block:'nearest'})}
});

function sectionHead(title,desc=''){return `<div class="secthead"><div><h2>${esc(title)}</h2>${desc?`<p>${esc(desc)}</p>`:''}</div></div>`}
function lessonMistakes() {
  const wrong=[];
  for(const [key,state] of Object.entries(db.lessonChecks||{})) {
    if(!DATA.lessonChecks[key])continue;
    for(const [slot,a] of Object.entries(state.answers)) {
      if(!a.checked)continue;
      const q=lessonQuestion(key,slot);
      if(!correct(q,a.sel))wrong.push({key,slot,a,q});
    }
  }
  return wrong;
}
function review() {
  const tasks=pendingWrong(), units=lessonMistakes();
  const top=homeLink()+header('Работа над ошибками');
  if(!tasks.length&&!units.length)return top+`<div class="panel"><h2>Пока нет ошибок для повтора</h2><p>Здесь появятся задания, в которых ты ошибся.</p></div>`;
  const links=tasks.map(([k,i,q])=>entry('run/'+k+'/'+i,q.stem[1],sets[k].title+' · Вопрос '+(i+1),'arrow.counterclockwise','Разобрать')).join('');
  const lessons=units.map(({key,slot,a,q})=>{
    const [n,i]=key.split('-').map(Number), l=allTopics[n-1].lessons[i];
    return `<details class="review"><summary>${esc(l.title[1])} · ${slot==='inline'?'Проверь себя':'Итоговый вопрос '+(Number(slot)+1)}</summary><p>${tr(q.stem)}</p>${q.options.map((pair,j)=>`<p>${String.fromCharCode(65+j)}. ${tr(pair)}</p>`).join('')}${ru([q.stem[1],...q.options.map((pair,j)=>String.fromCharCode(65+j)+'. '+pair[1])].join('\n'),'Перевод задания')}<p>Твой ответ · ${a.sel.map(j=>String.fromCharCode(65+j)).join(', ')}</p>${mcFeedback(q,a)}${btn('topic/'+n+'/'+i,'Открыть урок','ghost')}</details>`;
  }).join('');
  return top+(lessons?sectionHead('Из уроков')+`<div class="panel">${lessons}</div>`:'')+(links?sectionHead('Из практики и пробников')+`<div class="rowlist">${links}</div>`:'');
}

function examInfo(key){const a=db.exams[key],s=sets[key];rememberStep(key);if(a?.status==='submitted')return results(key);if(a?.status==='active')return examResume(key);return homeLink()+header(s.title,'90 минут · Все восемь тем')+`<div class="panel"><h2>Перед началом</h2><p>В варианте ${s.quiz.length} тестовых вопросов и ${s.cases.length} письменных кейса. Отведи около 30 минут на тесты и по 30 минут на каждый кейс.</p><div class="infobox"><strong>Как начисляются баллы</strong><p>24 балла можно получить за полностью верные ответы в тестах и 26 — за два кейса. После сдачи оцени каждый кейс по четырём критериям. Количество вопросов и распределение баллов выбраны для тренировки.</p></div><p>На экзамене ответы пишут на английском. Максимум — 50 баллов, обязательный порог — 17,5. В открытом ответе одинаково важны качество анализа и использование фактов, понятий и примеров.</p><p class="smallnote">Таймер продолжит отсчёт, даже если ты закроешь страницу. Ответы сохраняются в этом браузере. Во время пробника доступны перевод слов и перевод заданий.</p>${action('start:'+key,'Начать пробник на 90 минут')}</div>`}
function remaining(k){return Math.max(0,Math.ceil(((db.exams[k]?.until||0)-Date.now())/1000))}
function clock(seconds){return Math.floor(seconds/60).toString().padStart(2,'0')+':'+(seconds%60).toString().padStart(2,'0')}
function examResume(k){const a=db.exams[k];return homeLink()+header(sets[k].title)+`<div class="panel"><h2>Пробник начат</h2><p class="timer" data-clock="${k}">Осталось ${clock(remaining(k))}</p>${btn('run/'+k+'/'+(a.page||0),'Продолжить пробник')}</div>`}
function startExam(k){rememberStep(k);db.exams[k]={status:'active',started:Date.now(),until:Date.now()+90*60000,answers:{},page:0};save();push('run/'+k+'/0')}
function finishExam(k,expired=false){const a=db.exams[k];if(a?.status!=='active')return;a.status='submitted';a.finished=Date.now();a.expired=expired;save()}
function updateTimers(){for(const k of Object.keys(db.exams)){if(db.exams[k]?.status!=='active')continue;if(remaining(k)<=0){finishExam(k,true);if(tabPath()[1]===k){closeDialog();push('result/'+k)}else render();continue}document.querySelectorAll('[data-clock="'+k+'"]').forEach(el=>el.textContent='Осталось '+clock(remaining(k)))}}
function mcFeedback(q,a){const success=correct(q,a.sel);return `<div class="feedback ${success?'ok':'bad'}"><strong>${success?'Верный ответ':'Разбор ошибки'}</strong><p>${q.correct.length===1?'Верный вариант':'Верные варианты'} · ${q.correct.map(i=>String.fromCharCode(65+i)).join(', ')}</p><p>${tr(q.why)}</p>${q.optionNotes?`<div class="line"></div>${q.optionNotes.map((n,i)=>`<p><b>${String.fromCharCode(65+i)}.</b> ${tr(n)}</p>`).join('')}`:''}${ru([q.why[1],...(q.optionNotes||[]).map((n,i)=>String.fromCharCode(65+i)+'. '+n[1])].join('\n'),'Перевод разбора')}</div>`}
function caseRubric(q,a,k,i){const checked=a.ratings||[];return `<div class="feedback"><strong>Образец ответа</strong><p>${tr(q.model)}</p>${ru(q.model[1],'Перевод образца')}</div><div class="rubricbox"><h3>Проверь свой ответ</h3><p class="smallnote">Отметь критерии, которым отвечает твоя работа. Если ты предложил другое решение, оцени, насколько убедительно его подтверждают факты.</p>${q.criteria.map((c,j)=>`${j===0?'<h4>Анализ и рекомендация · 50%</h4>':j===2?'<h4>Факты и понятия курса · 50%</h4>':''}<label class="checkrow"><input type="checkbox" data-rating="${i}" data-criterion="${j}" data-set="${k}" ${checked.includes(j)?'checked':''}><span>${tr(c)}</span></label>`).join('')}${ru(q.criteria.map((c,j)=>(j+1)+'. '+c[1]).join('\n'),'Перевод критериев')}<p class="smallnote">Проверь английский. Найди свою рекомендацию, факт из условия и фразу, объясняющую, как они связаны. В этом помогут выражения «because» и «this suggests».</p>${action('assess:'+k+':'+i,a.reviewed?'Сохранить новую оценку':'Сохранить оценку',a.reviewed?'ghost':'btn')}</div>`}
function renderItem(k,i){const s=sets[k],q=items(s)[i],a=attempt(k,i),exam=k.startsWith('e'),locked=exam&&db.exams[k]?.status==='submitted',mc=!!q.correct;
const show=mc?(locked||!exam&&a.checked):(locked||!exam&&a.reveal);
const texts=[q.stem[1],...(q.options||[]).map((p,n)=>String.fromCharCode(65+n)+'. '+p[1])].join('\n');
let item=`<div class="over eyebrow">${mc?'Тестовый вопрос':'Письменный кейс'} · ${i+1} из ${items(s).length}</div><div class="question"><p>${tr(q.stem)}</p></div>`;
if(mc){const multi=exam || q.correct.length>1;
item+=`<p class="smallnote">${multi?'Выбери все верные варианты.':'Выбери один вариант.'}</p><div role="group" aria-label="Варианты ответа">${q.options.map((p,j)=>{const picked=(a.sel||[]).includes(j),right=q.correct.includes(j);return `<label class="pick ${show?(right?'right':picked?'wrong':''):''}"><input type="${multi?'checkbox':'radio'}" name="choice-${k}-${i}" data-choice="${j}" data-set="${k}" data-item="${i}" ${picked?'checked':''} ${show?'disabled':''}><span class="letter">${String.fromCharCode(65+j)}.</span><span>${tr(p)}</span>${show&&(right||picked)?`<span class="mark">${sf(right?'checkmark.circle.fill':'xmark.circle.fill')} ${right?(picked?'Верно':'Пропущен верный вариант'):'Ошибка'}</span>`:''}</label>`}).join('')}</div>${ru(texts)}`;if(show){item+=mcFeedback(q,a);if(!exam)item+=action('retry:'+k+':'+i,'Попробовать ещё раз','ghost')}else if(!exam)item+=action('check:'+k+':'+i,'Проверить ответ','btn',a.sel?.length?'':'disabled');}
else{item+=ru(texts)+`<label class="smallnote" for="answer-${k}-${i}">Твой ответ на английском</label><textarea id="answer-${k}-${i}" data-case="${i}" data-set="${k}" placeholder="Предложи решение на английском и подкрепи его фактами из условия." ${locked?'readonly':''}>${esc(a.text||'')}</textarea>`;if(show)item+=caseRubric(q,a,k,i);else if(!exam)item+=action('reveal:'+k+':'+i,'Сравнить с образцом','btn',a.text?.trim()?'':'disabled')}
if(q.pages)item+=`<div class="source">Источник · ${sourcePages(q.pages)}</div>`;
return item}
function questionMap(k,index){const set=sets[k],exam=k.startsWith('e');return `<div class="map">${items(set).map((q,i)=>{const a=attempt(k,i);const done=q.correct?(exam?a.sel?.length:a.checked):(exam?a.text?.trim():a.reviewed);return `<a class="${done?'answered':''} ${i===index?'sel':''}" href="#run/${k}/${i}" aria-label="${q.correct?'Вопрос':'Кейс'} ${i+1}" ${i===index?'aria-current="step"':''}>${i+1}</a>`}).join('')}</div>`}
function run(k,i) {
  const set=sets[k], list=items(set), rec=db.exams[k], exam=k.startsWith('e'), locked=exam&&rec?.status==='submitted';
  if(exam&&!rec)return examInfo(k);
  if(exam&&!locked&&Date.now()>=rec.until){finishExam(k,true);return results(k)}
  rememberStep(k);
  if(exam&&!locked&&rec.page!==i){rec.page=i;save()}
  if(!exam) {
    db.practicePages ??= {};
    if(db.practicePages[k]!==i){db.practicePages[k]=i;save()}
  }
  const last=i===list.length-1, map=questionMap(k,i);
  const done=exam ? !locked || list[i].correct || attempt(k,i).reviewed : !practicePending(k,i);
  let next;
  if (exam) {
    if (!last) next=btn('run/'+k+'/'+(i+1),'Следующее задание');
    else next=locked ? btn('result/'+k,'К результату') : action('submit:'+k,'Сдать пробник');
  } else {
    const later=list.findIndex((_,index)=>index>i && practicePending(k,index));
    const remaining=later<0 ? firstPending(k) : later;
    next=remaining<0 ? btn('summary/'+k,'Итоги практики') : btn('run/'+k+'/'+remaining,'Следующее задание');
  }
  const status=exam?(locked?'Пробник сдан':'Осталось '+clock(remaining(k))):set.kind;
  return `<div class="study-page">${homeLink()}${header(set.title,'',`<span class="clocktag" ${exam&&!locked?'data-clock="'+k+'"':''}>${esc(status)}</span>`)}
    <section class="practicebox">${k==='sample'?'<p class="smallnote">Ключи к шести вопросам составлены по лекциям. Неоднозначные варианты поясняются в разборах.</p>':''}${renderItem(k,i)}
    <div class="qfoot">${i?btn('run/'+k+'/'+(i-1),'Назад','text-link'):'<span></span>'}<span data-task-next>${done?next:''}</span></div></section>
    <details class="support-panel task-map"><summary>Все задания · ${list.length}</summary>${map}${exam && !last?(locked?btn('result/'+k,'К результату','text-link'):action('submit:'+k,'Сдать досрочно','text-link')):''}</details></div>`;
}
function summary(k) {
  const s=sets[k], check=s.quiz.filter((q,i)=>attempt(k,i).checked&&correct(q,attempt(k,i).sel)).length;
  const pending=firstPending(k), step=stepByKey.get(k);
  let forward;
  if(pending>=0) forward=btn(practicePath(k),'Продолжить с пропущенного задания');
  else forward=step?nextButton(step):btn('desk','К плану подготовки');
  return `<div class="study-page">${homeLink()}${header(s.title)}<section class="panel"><h2>Итоги практики</h2>
    <p class="resultbig">${check} / ${s.quiz.length}</p><p>Верных ответов в тестовой части.</p>
    <p>Проверено заданий: ${attemptedCount(k)} из ${items(s).length}.</p>
    <details class="review"><summary>Разобрать свои ответы</summary>${questionMap(k,-1)}</details><div class="readerfoot">${forward}</div></section></div>`;
}

function score(k){const s=sets[k];const completed=s.cases.every((_,i)=>attempt(k,s.quiz.length+i).reviewed);const mc=24*s.quiz.reduce((n,q,i)=>n+Number(correct(q,attempt(k,i).sel)),0)/s.quiz.length;const earned=s.cases.reduce((v,q,j)=>v+(attempt(k,s.quiz.length+j).ratings||[]).length/q.criteria.length,0);const open=26*earned/s.cases.length;return {mc,open,completed,total:open+mc}}
function num(n){return Math.round(n*100)/100}
function rememberScore(k){const a=db.exams[k],s=score(k);if(!a||a.status!=='submitted')return;const history=db.history[k]??=[];let h=history.find(x=>x.started===a.started);if(!h){h={started:a.started};history.push(h)}Object.assign(h,{total:s.completed?num(s.total):null,mc:num(s.mc)});save()}
function results(k){const a=db.exams[k],s=sets[k];if(!a||a.status!=='submitted')return examInfo(k);const v=score(k);
const missing = s.cases.findIndex((_,j)=>!attempt(k,s.quiz.length+j).reviewed);
const forward = missing >= 0 ? btn('run/'+k+'/'+(s.quiz.length+missing),'Оценить кейс '+(missing+1)) : nextButton(stepByKey.get(k));
return `<div class="study-page">${homeLink()}${header(s.title+' · Результаты',a.expired?'Время вышло. Попытка завершена.':'Пробник сдан.')}<div class="panel"><div class="over eyebrow">${v.completed?'Итог с учётом самооценки':'Баллы за тестовую часть'}</div><p class="resultbig">${num(v.completed?v.total:v.mc)} / ${v.completed?'50':'24'}</p><p>${v.completed?`Тесты: ${num(v.mc)}/24 · Кейсы: ${num(v.open)}/26. ${v.total>=17.5?'По тренировочной шкале порог достигнут.':'По тренировочной шкале балл ниже порога.'} Порог курса — 17,5 из 50.`:'Сравни письменные ответы с образцами и отметь критерии для каждого кейса. После этого появится итог из 50 баллов.'}</p><div class="readerfoot">${forward}</div></div><details class="support-panel task-map"><summary>Разбор заданий и повторная попытка</summary>${questionMap(k,-1)}<p class="smallnote">Письменную часть пробника ты оцениваешь самостоятельно. На экзамене работу проверяет преподаватель.</p>${action('retake:'+k,'Пройти ещё раз','ghost')}</details></div>`;
}

function language(){
 showDialog(`<h2>Настройки перевода</h2><p>Наведи курсор на английское слово в уроке или задании, чтобы увидеть его значение. Щёлкни по слову, чтобы закрепить подсказку. Клавиша Esc закрывает её.</p><p>Под английским текстом можно раскрыть русский перевод. Здесь можно включить его для всех уроков и заданий.</p><label class="sett"><input id="translation-setting" type="checkbox" ${db.showTranslation?'checked':''}>Сразу показывать русский перевод</label><label class="sett"><input id="hover-setting" type="checkbox" ${db.hover?'checked':''}>Показывать перевод при наведении</label><div class="readerfoot">${action('close','Готово')}</div>`);
}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'})});
function showDialog(html){document.getElementById('dialogbody').innerHTML=html;dialog.querySelector("h2")?.setAttribute("id","dialog-title");if(!dialog.open)dialog.showModal()}
function closeDialog(){if(dialog.open)dialog.close()}
function parseIndex(v,lo,hi){const n=Number(v);return Math.max(lo,Math.min(hi,Number.isInteger(n)?n:lo))}
function render() {
  const [route='desk', id, val] = tabPath();
  const key = Object.hasOwn(sets,id) ? id : null;
  let html;
  hideTip();
  if (route==='topic' || route==='test') {
    const n=parseIndex(id,1,allTopics.length);
    const j=parseIndex(val,0,units.get(n).lessons.length-1);
    html=route==='test' ? lessonTest(n,j) : lesson(n,j);
  } else if (route==='run' && key) {
    html=run(key,parseIndex(val,0,items(sets[key]).length-1));
  } else if (route==='summary' && key && !key.startsWith('e')) {
    html=summary(key);
  } else if ((route==='exam' || route==='result') && key?.startsWith('e')) {
    html=examInfo(key);
  } else if (route==='review') {
    html=review();
  } else {
    html=desk(route,route==='block' ? 2*parseIndex(id,1,4)-1 : 0);
  }
  main.innerHTML=html;
  document.title=(main.querySelector('h1')?.textContent||'План подготовки')+' · Практикум';
  if(prevPath!==location.hash){window.scrollTo(0,0);prevPath=location.hash;main.focus({preventScroll:true})}
  if(storageError)main.insertAdjacentHTML('beforeend','<p class="smallnote">Браузер не разрешил сохранять данные. Прогресс доступен до закрытия страницы.</p>');
}
document.addEventListener('change',ev=>{const el=ev.target;if(el.id==='translation-setting'){db.showTranslation=el.checked;save();render();return}
if(el.id==='hover-setting'){db.hover=el.checked;save();return}
if(el.matches('[data-choice]')){const k=el.dataset.set,i=+el.dataset.item;if(k.startsWith('e')&&(db.exams[k]?.status!=='active'||remaining(k)===0)){updateTimers();return}const sel=[...document.querySelectorAll('[data-choice]:checked')].map(e=>Number(e.dataset.choice));writeAttempt(k,i,{sel});const check=document.querySelector('[data-action^="check:"]');if(check)check.disabled=!sel.length;document.querySelector('.map .sel')?.classList.toggle('answered',sel.length>0&&k.startsWith('e'));return}
if(el.matches('[data-rating]')){const k=el.dataset.set,i=+el.dataset.rating;if(!k.startsWith('e')) document.querySelector('[data-task-next]')?.replaceChildren();writeAttempt(k,i,{ratings:[...document.querySelectorAll('[data-rating]:checked')].map(e=>Number(e.dataset.criterion)),reviewed:false});if(k.startsWith('e'))rememberScore(k);return}});
document.addEventListener('input',ev=>{const el=ev.target;if(el.matches('textarea[data-case]')){const k=el.dataset.set,i=+el.dataset.case;if(k.startsWith('e')&&(db.exams[k]?.status!=='active'||!remaining(k))){updateTimers();return}writeAttempt(k,i,{text:el.value,reviewed:false});if(!k.startsWith('e')) document.querySelector('[data-task-next]')?.replaceChildren();const b=document.querySelector('[data-action^="reveal:"]');if(b)b.disabled=!el.value.trim();if(k.startsWith('e'))document.querySelector('.map .sel')?.classList.toggle('answered',!!el.value.trim())}});
document.addEventListener('click',ev=>{const el=ev.target.closest('[data-action]');if(!el)return;const [cmd,k,n]=el.dataset.action.split(':'),i=Number(n);if(cmd==='close'){closeDialog();return}if(cmd==='language'){language();return}
if(cmd==='complete'){
  const step = stepByKey.get('topic/'+k+'/'+i);
  if (!step) return;
  const key=k+'-'+i;
  if (DATA.lessonChecks[key] && !db.lessons[key]) { push('test/'+k+'/'+i); return; }
  db.lessons[key]=true;save();
  const next=nextStep(step);
  push(next?stepPath(next):'desk');return;
}
if(cmd==='start'){startExam(k);return}if(cmd==='retake'){showDialog(`<h2>Начать новую попытку?</h2><p>Ответы этой попытки будут заменены новыми. Итоговый балл завершённой попытки сохранится в истории.</p><div class="buttons">${action('close','Оставить текущую попытку','ghost')}${action('confirmretake:'+k,'Начать новую попытку')}</div>`);return}
if(cmd==='confirmretake'){rememberScore(k);closeDialog();startExam(k);return}
if(cmd==='submit'){const s=sets[k],num=items(s).filter((q,j)=>q.correct?!attempt(k,j).sel?.length:!attempt(k,j).text?.trim()).length;showDialog(`<h2>Сдать пробник?</h2><p>${num?`Заданий без ответа: ${num}.`:'Все задания заполнены.'} После сдачи ответы можно будет просмотреть и оценить.</p><div class="buttons">${action('close','Продолжить работу','ghost')}${action('confirmsubmit:'+k,'Сдать пробник')}</div>`);return}
if(cmd==='confirmsubmit'){finishExam(k);rememberScore(k);closeDialog();push('result/'+k);return}
const a=attempt(k,i);if(cmd==='check'&&!k.startsWith('e')&&a.sel?.length)writeAttempt(k,i,{checked:true});if(cmd==='retry'&&!k.startsWith('e'))writeAttempt(k,i,{checked:false,sel:[]});if(cmd==='reveal'&&!k.startsWith('e')&&a.text?.trim())writeAttempt(k,i,{reveal:true});if(cmd==='assess'){writeAttempt(k,i,{reviewed:true});if(k.startsWith('e'))rememberScore(k);toast('Оценка сохранена')}render();if(cmd==='check')document.querySelector('.feedback')?.scrollIntoView({block:'nearest'});if(cmd==='assess'&&k.startsWith('e'))push('result/'+k)});
let pinned=false;
function hideTip(){tip.hidden=true;wordTarget=null;pinned=false}
function showTip(el){if(!el)return;const rect=el.getBoundingClientRect();const word=el.dataset.word,context=el.dataset.context;tip.innerHTML=`<strong>${esc(el.textContent)}</strong>${word?' · '+esc(word):''}${context?`<div>${esc(context)}</div>`:''}`;tip.hidden=false;wordTarget=el;const t=tip.getBoundingClientRect();tip.style.left=Math.max(6,Math.min(innerWidth-t.width-6,rect.left))+'px';tip.style.top=(rect.top-t.height>12?rect.top-t.height-7:Math.min(innerHeight-t.height-6,rect.bottom+7))+'px'}
document.addEventListener('pointerover',e=>{const w=e.target.closest('.word');if(w&&!pinned&&db.hover)showTip(w);else if(!w&&!pinned)hideTip()});document.addEventListener('pointerout',e=>{if(!pinned&&wordTarget&&!e.relatedTarget?.closest?.('.word'))hideTip()});document.addEventListener('click',e=>{const w=e.target.closest('.word');if(w){if(wordTarget===w&&pinned)hideTip();else{showTip(w);pinned=true}}else hideTip()});document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()});window.addEventListener('scroll',hideTip,{passive:true});window.addEventListener('resize',hideTip);dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
window.addEventListener('hashchange',render);window.addEventListener('pageshow',updateTimers);window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{db=JSON.parse(e.newValue);render()}catch{}}});
setInterval(updateTimers,1000);render();
