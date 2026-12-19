'use strict';

// Each illustration poses a decision the learner can make from the visible scene.
const lessonScenes = {
  '1-0': [
    "tickets",
    ["A passenger buys a train ticket at a counter while another holds up a phone.", "На вокзале один пассажир покупает билет в кассе, другой показывает посадочный талон на телефоне."],
    ["What changed for the passenger?", "Что изменилось для пассажира?"],
    ["A mobile ticket lets a passenger go straight to boarding. Ask who used to miss a train or lose valuable time in the queue, and how often that happened.", "Билет в телефоне позволяет пройти к посадке без очереди в кассу. Чтобы оценить возможность, узнай, для каких пассажиров очередь действительно стоила времени или сорванной поездки."]
  ],
  '2-3': [
    "greenhouse",
    ["An engineer holds up a wireless sensor. A grower installs a similar device in a greenhouse.", "Инженер показывает беспроводной датчик, садовод устанавливает такой датчик в теплице."],
    ["How might knowledge leave a lab?", "Как знание покидает лабораторию?"],
    ["Suppose a grower adapted a design described in an open research paper. That would be evidence of a knowledge spillover. A similar-looking device might also have been bought from a supplier. Ask how the grower found and applied the idea.", "Допустим, фермер узнал об открытом исследовании и сам приспособил датчик для теплицы. Увидеть переток знаний помогает история передачи идеи. Внешне точно так же могла выглядеть обычная покупка прибора."]
  ],
  '3-3': [
    "interview",
    ["A receptionist points to an entry in an open logbook. The visitor holds a notebook.", "Сотрудница за стойкой указывает на запись в раскрытом журнале, посетитель держит блокнот."],
    ["How would you start the interview?", "С чего начать интервью?"],
    ["Ask the receptionist to find the last late check-in in the log and walk you through it. How long did it take? Who else had to help?", "Попроси сотрудницу найти последний случай ночного заселения и восстановить события по журналу. Потом уточни, сколько времени ушло и к кому пришлось обратиться."]
  ],
  '4-1': [
    "arrival",
    ["A traveller with a suitcase peers through a glass door. The clock reads eleven.", "Путешественник с чемоданом заглядывает сквозь стеклянную дверь. Часы у входа показывают одиннадцать."],
    ["What can you actually observe?", "Что здесь можно наблюдать?"],
    ["The traveller is standing outside a closed door with a suitcase. What have they tried already? Check the arrival time, the arrangement with the hotel and how they eventually got a key. This separates the event, the difficulty and its possible cause.", "Гость стоит с чемоданом у закрытой двери. Что он уже попробовал сделать? Уточни время приезда по билету, договорённости с отелем и способ получения ключа. Ответы разделят событие, затруднение и его причину."]
  ],
  '5-2': [
    "workshop",
    ["A visitor holds a clay bowl in a pottery studio. A potter stands behind the counter.", "В гончарной мастерской посетитель держит глиняную чашу. За стойкой стоит мастер в фартуке."],
    ["What is the workshop customer paying for?", "За что платит участник мастер-класса?"],
    ["The studio combines a pottery class with firing in its kiln. Together the services let a customer take home a finished bowl. This is complementarity, one way to create value.", "Мастерская может объединить урок лепки с обжигом в своей печи. Вместе две услуги позволяют унести готовую чашу. Так работает взаимодополняемость, один из механизмов создания ценности."]
  ],
  '6-5': [
    "shoes",
    ["A person photographs a trainer on display in a shoe shop. A box sits on the counter.", "Человек фотографирует кроссовок в обувном магазине. На столе стоит коробка."],
    ["How could you test demand without holding stock?", "Как проверить спрос без своего склада?"],
    ["In the Zappos example, customers saw the shoes online. After an order, the founder bought the pair in a shop and shipped it. The purchase tested demand. Manual fulfilment left the economics of scaling open.", "В примере Zappos покупатель видел обувь на сайте. После заказа основатель покупал пару в обычном магазине и отправлял клиенту. Покупка проверяла спрос, а расходы на ручное исполнение оставляли вопрос о масштабировании открытым."]
  ],
  '7-1': [
    "keycard",
    ["A hotel employee shows a colleague how a key card opens a door.", "Сотрудник отеля демонстрирует коллеге, как приложить карту к дверному замку."],
    ["Why might a pragmatist want a reference?", "Почему прагматику важен опыт коллеги?"],
    ["A manager might ask what happened the last time a lock failed at night. A reference from a hotel with similar occupancy and night staffing speaks to this operational risk.", "Управляющий может спросить, что происходит, когда замок не читает карту ночью. Рекомендация от отеля с такой же нагрузкой и ночной сменой отвечает на его операционный риск."]
  ],
  '8-3': [
    "investor",
    ["A founder shows an investor a small prototype across a desk.", "Основатель показывает инвестору небольшой работающий прототип."],
    ["What does a working prototype establish?", "Что именно доказывает прототип?"],
    ["A demonstration can show that the device works. The investor still needs evidence about buyers, the reachable market and whether the team can repeat a sale.", "Инвестор может увидеть, что устройство работает. Для оценки инвестиции ему ещё понадобятся сведения о покупателях, объёме доступного рынка и способности команды повторять продажи."]
  ],
  '9-2': [
    "introduction",
    ["A hotel manager introduces a founder to a colleague at a desk.", "Управляющая отеля знакомит основателя с коллегой, который может согласовать покупку."],
    ["Which action moves the sale forward?", "Какое действие приближает продажу?"],
    ["The manager introduces the founder to the budget owner and puts her reputation behind that introduction. The next measurable step is to agree on a meeting to discuss terms for a pilot.", "Управляющая познакомила основателя с владельцем бюджета и вложила в это свою репутацию. Следующий измеримый шаг — узнать условия пилота и договориться о встрече."]
  ],
  '10-0': [
    "bakery",
    ["At a bakery counter, a founder watches a member of staff pack an order.", "У прилавка пекарни основатель наблюдает, как сотрудник упаковывает заказ."],
    ["What could you learn by watching?", "Что даёт наблюдение на месте?"],
    ["The founder can time the packing step and see where an order waits. This helps frame a hypothesis about wasted time. Whether the owner pays for a pilot tests a different part of the business model.", "Основатель может засечь время упаковки и увидеть, где заказ ждёт. Это помогает сформулировать гипотезу о потерях. Решение владельца оплатить пилот проверит другую часть бизнес-модели."]
  ],
  '11-0': [
    "warehouse",
    ["A warehouse picker compares two packages while an observer takes notes.", "Сборщик заказа выбирает между двумя похожими коробками, наблюдатель записывает его действия."],
    ["What might explain a picking error?", "Чем объяснить ошибку при сборке?"],
    ["If similar packaging causes errors, high-contrast labels should reduce them. If the ordering system sends the wrong item code, changing the labels may do little. The two explanations give different predictions.", "Если причина в похожей упаковке, контрастные метки должны снизить долю ошибок. Если неверный артикул приходит из системы заказов, те же метки вряд ли помогут. Два объяснения дают разные прогнозы."]
  ],
  '12-1': [
    "bookshop",
    ["A student collects a textbook at the counter of a small campus bookshop.", "В небольшом книжном магазине кампуса студентка получает учебник у стойки."],
    ["How could a narrow group help a marketplace?", "Почему узкая группа может дать преимущество?"],
    ["A used-textbook marketplace could start with one required course. Students share a reading list and buying season. As more of them join, matching a particular book to a buyer becomes easier.", "Площадка подержанных учебников может начать с одного обязательного курса. У студентов совпадают список книг и сроки покупки. Чем больше участников этой группы, тем легче найти нужный экземпляр и покупателя."]
  ]
};

function sceneFigure([file, alt, heading, explanation]) {
  const translation = ru(alt[1]+' '+heading[1], 'Перевод иллюстрации');
  return `<figure class="lesson-visual scene-figure"><img src="assets/illustrations/${file}.webp" width="615" height="615" lang="en" alt="${esc(alt[0])}"><figcaption>
    <strong lang="en">${tr(heading)}</strong>${translation}
    <details class="visual-answer"><summary>Посмотреть разбор</summary><p lang="en">${tr(explanation)}</p>${ru(explanation[1],'Перевод разбора')}</details>
  </figcaption></figure>`;
}

function conceptFigure({title,kind,items}) {
  const flow = kind === 'flow', tag = flow ? 'ol' : 'ul';
  const display = text => Array.isArray(text) ? tr(text) : esc(text);
  const bilingual = Array.isArray(title);
  const translation = bilingual ? ru([title[1], ...items.map(([name,detail]) => name[1]+' — '+detail[1])].join('\n'), 'Перевод схемы') : '';
  return `<figure class="lesson-visual concept-figure"><figcaption>${display(title)}</figcaption>
    <${tag} class="concept-items ${flow?'flow':'compare'}">${items.map(([name,detail]) => `<li><strong>${display(name)}</strong><span>${display(detail)}</span></li>`).join('')}</${tag}>
    ${translation}</figure>`;
}

function chartFrame(title, content, note, keyTranslation) {
  return `<figure class="lesson-visual number-figure"><figcaption lang="en">${tr(title)}</figcaption>
    ${content}${ru(title[1]+'\n'+keyTranslation, 'Перевод схемы')}
    <details class="visual-answer"><summary>Посмотреть разбор</summary><p class="figure-note" lang="en">${tr(note)}</p>${ru(note[1], 'Перевод разбора')}</details></figure>`;
}

function chartBars(rows) {
  return `<ul class="figure-bars">${rows.map(([label, percent],i) => `<li><span>${tr(label)}</span><div class="bar-track" aria-hidden="true"><i class="series-${i%3}" style="width:${percent}%"></i></div><b>${percent}%</b></li>`).join('')}</ul>`;
}

function splitStrip(entries) {
  return `<div class="split-strip" aria-hidden="true">${entries.map(([,value],i)=>`<span class="series-${i}" style="flex:${value}"></span>`).join('')}</div>
    <ul class="split-key">${entries.map(([label,value],i)=>`<li><i class="series-${i}"></i><span>${tr(label)}</span><b>€${value}</b></li>`).join('')}</ul>`;
}

function quantitativeFigure(key) {
  switch (key) {
    case '4-2':
      return chartFrame(['How much time do four changes cost in a week?', 'Сколько времени уходит на четыре переноса за неделю?'],
        `<ol class="quarters" lang="en">${'<li>15 min</li>'.repeat(4)}</ol><div class="number-result">60 min <span>${tr(['per coordinator per week','у одного координатора за неделю'])}</span></div>`,
        ['The log records four changes. The coordinator estimates 15 minutes per change. Time the next few changes to check that estimate.', 'В журнале зафиксированы четыре переноса. Каждый занимает 15 минут по оценке координатора. Замерь следующие несколько переносов, чтобы проверить эту оценку.'],
        'Четыре переноса по 15 минут дают 60 минут в неделю у одного координатора.');
    case '5-1':
      return chartFrame(['Where does €90 in monthly savings go?', 'Как распределяются 90 € ежемесячной экономии?'],
        splitStrip([[['Hotel keeps','Остаётся отелю'],60],[['Supplier contribution','Вклад поставщика до постоянных затрат'],22],[['Variable cost','Переменные затраты'],8]]),
        ['The hotel pays €30 and keeps €60 of the savings. The supplier spends €8 to deliver the service. Its remaining €22 must still cover fixed costs.', 'Отель платит 30 € и сохраняет 60 € экономии. Поставщик тратит 8 € на обслуживание. Из оставшихся 22 € ему ещё предстоит покрыть постоянные затраты.'],
        'Отель сохраняет 60 €. Вклад поставщика до постоянных затрат составляет 22 €, переменные затраты — 8 €.');
    case '6-2':
      return chartFrame(['Which page has the higher purchase rate?', 'На какой странице выше доля оплат?'],
        chartBars([[['A · 12 payments from 100 visitors','A · 12 оплат на 100 посетителей'],12],[['B · 20 payments from 200 visitors','B · 20 оплат на 200 посетителей'],10]]),
        ['Page B records more payments. Page A generates more payments per 100 visitors. The observed difference may still be sampling variation.', 'Страница B получила больше оплат, а страница A — больше оплат на 100 посетителей. Наблюдаемая разница может быть случайной.'],
        'Страница A — 12 оплат на 100 посетителей (12%). Страница B — 20 оплат на 200 посетителей (10%).');
    case '7-0': {
      const cols = [['Month','Месяц'],['First-time users','Новые школы за месяц'],['Total ever tried','Школы, попробовавшие продукт с начала наблюдения']];
      return chartFrame(['New schools and cumulative adoption', 'Новые школы и накопленный итог'],
        `<table class="curve-table"><thead><tr>${cols.map(p=>`<th scope="col">${tr(p)}</th>`).join('')}</tr></thead><tbody>${[[1,5,5],[2,20,25],[3,10,35]].map(([m,a,b])=>`<tr><th scope="row">${m}</th><td>${a}<i style="width:${a/35*65}%" class="series-0" aria-hidden="true"></i></td><td>${b}<i style="width:${b/35*65}%" class="series-1" aria-hidden="true"></i></td></tr>`).join('')}</tbody></table>`,
        ['Fewer new schools joined in month three than in month two, yet the cumulative count rose from 25 to 35. To measure continued use, check subsequent activity.', 'В третий месяц пришло меньше новых школ, чем во второй. Накопленное число всё равно выросло с 25 до 35. Чтобы узнать, сколько школ продолжает пользоваться продуктом, нужны данные об активности.'],
        'Столбцы показывают месяц, число новых школ за месяц и число всех школ, попробовавших продукт с начала наблюдения.');
    }
    case '7-4':
      return chartFrame(['How much of this market becomes annual revenue?', 'Какая часть потенциала станет годовой выручкой?'],
        `<p class="calc-assumptions">${tr(['80 eligible departments × €600 per year = €48,000 in potential annual sales.', '80 подходящих кафедр × 600 € в год = 48 000 € потенциальных продаж за год.'])}</p>
         <label for="market-count" class="calc-control">${tr(['Departments buying a licence','Кафедры, купившие лицензию'])} <output for="market-count" data-count>20</output></label><input id="market-count" data-market-count type="range" min="0" max="80" step="1" value="20">
         <div class="number-result" aria-live="polite"><b data-revenue>€12,000</b><span>${tr(['annual revenue','выручка за полный год'])}</span></div>`,
        ['Move the slider to vary the number of paying departments. The market potential stays fixed. Each buyer takes one licence for a full year.', 'Передвигай ползунок, чтобы менять число покупателей. Годовой потенциал сегмента остаётся прежним. Каждая кафедра покупает одну лицензию на полный год.'],
        'Потенциал — 80 кафедр по 600 € в год, всего 48 000 €. Ползунок меняет число покупателей. Под ним показана годовая выручка при выбранном числе кафедр.');
    case '8-5':
      return chartFrame(['What ownership share does €250,000 buy?', 'Какую долю получит инвестор за 250 000 €?'],
        `<p class="calc-assumptions">${tr(['The investor contributes €250,000. The parties quote a valuation of €1 million.', 'Инвестор вносит 250 000 €. Стороны называют оценку в 1 млн €.'])}</p>
         <label class="valuation-control">${tr(['When was the company valued?', 'Когда оценили компанию?'])}<select lang="en" data-valuation><option value="pre">Pre-money · before the investment</option><option value="post">Post-money · after the investment</option></select></label>
         <div class="ownership-bar bar-track" aria-hidden="true"><i class="series-1" data-investor style="width:20%"></i></div><div class="number-result" aria-live="polite"><b data-stake>20%</b><span>${tr(['Investor share','Доля инвестора'])} · <b data-basis>250,000 / 1,250,000</b></span></div>`,
        ['Assume the company issues new shares and there are no other changes in ownership. Divide the new investment by the post-money valuation to find the investor’s share.', 'Предположим, компания выпускает новые акции и других изменений в составе акционеров нет. Раздели сумму вложения на оценку после сделки, чтобы получить долю инвестора.'],
        'Инвестор вносит 250 000 €. Выбери, когда оценили компанию в 1 млн €: pre-money — до вложения, post-money — после. Под шкалой показана доля инвестора.');
    case '11-2':
      return chartFrame(['Did the pilot clear its 10-percentage-point threshold?', 'Достигнут ли порог в 10 процентных пунктов?'],
        chartBars([[['Reminder group · 36 out of 50','Группа с напоминанием · 36 из 50'],72],[['Comparison group · 30 out of 50','Группа сравнения · 30 из 50'],60]]),
        ['72% minus 60% is 12 percentage points. The observed difference clears the pilot threshold. A replication can test whether the effect holds.', '72% − 60% = 12 процентных пунктов. Наблюдаемая разница выше порога пилота. Повторная проверка покажет, воспроизводится ли эффект.'],
        'В группе с напоминанием — 36 из 50 (72%), в группе сравнения — 30 из 50 (60%).');
    default: return '';
  }
}

function lessonFigure(topic, index) {
  const key = topic+'-'+index;
  if (lessonScenes[key]) return sceneFigure(lessonScenes[key]);
  const concept = COURSE_DATA.visuals?.[key];
  return quantitativeFigure(key) || (concept ? conceptFigure(concept) : '');
}

function lessonCheck(lesson) {
  if (!lesson.check) return '';
  const {prompt,answer} = lesson.check;
  return `<section class="reasoning-check"><h2>Проверь себя</h2><p lang="en">${tr(prompt)}</p>${ru(prompt[1],'Перевод задания')}<details class="reasoning-answer"><summary>Посмотреть разбор</summary><p lang="en">${tr(answer)}</p>${ru(answer[1],'Перевод разбора')}</details></section>`;
}

document.addEventListener('input', event => {
  if (!event.target.matches('[data-market-count]')) return;
  const fig = event.target.closest('figure');
  fig.querySelector('[data-count]').textContent = event.target.value;
  fig.querySelector('[data-revenue]').textContent = '€'+(Number(event.target.value)*600).toLocaleString('en-GB');
});
document.addEventListener('change', event => {
  if (!event.target.matches('[data-valuation]')) return;
  const fig = event.target.closest('figure'), pre = event.target.value==='pre';
  fig.querySelector('[data-investor]').style.width = pre?'20%':'25%';
  fig.querySelector('[data-stake]').textContent = pre?'20%':'25%';
  fig.querySelector('[data-basis]').textContent = pre?'250,000 / 1,250,000':'250,000 / 1,000,000';
});
