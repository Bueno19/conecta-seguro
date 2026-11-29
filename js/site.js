const iconShapes = {
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>',
  'shield-check': '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3M8 12h8"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4m-4 4v2"/>',
  life: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="m5.6 5.6 4.3 4.3m4.2 4.2 4.3 4.3m0-12.8-4.3 4.3m-4.2 4.2-4.3 4.3"/>',
  alert: '<path d="M10.3 4.4a2 2 0 0 1 3.4 0l8 13.4A2 2 0 0 1 20 21H4a2 2 0 0 1-1.7-3.2Z"/><path d="M12 9v4m0 4h.01"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  play: '<path d="M8 5v14l12-7Z"/>',
  moon: '<path d="M20.9 13.3A9 9 0 0 1 10.7 3.1a9 9 0 1 0 10.2 10.2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  wallet: '<path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6m19 6h-5a2 2 0 0 0 0 4h5"/>',
  chat: '<path d="M20 11a7 7 0 0 1-7 7H8l-4 3V8a4 4 0 0 1 4-4h5a7 7 0 0 1 7 7ZM8 10h8m-8 4h5"/>',
  phone: '<path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z"/>',
  store: '<path d="M3 9 5 4h14l2 5v2a2 2 0 0 1-3 1.7 2 2 0 0 1-3 0 2 2 0 0 1-3 0 2 2 0 0 1-3 0 2 2 0 0 1-3 0A2 2 0 0 1 3 11V9Zm2 4v7h14v-7M9 20v-5h6v5M3 9h18"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-9 0v3"/>',
  tag: '<path d="M20 13 12 21l-9-9V4h8l9 9Z"/><path d="M7 8h.01"/>',
  file: '<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4M9 12h6m-6 4h6"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m5 9v-2a4 4 0 0 0-3-3.9"/>',
  key: '<circle cx="8" cy="10" r="4"/><path d="m11 13 8 8 2-2-2-2 1-1-2-2-1 1-4-4"/>',
  spark: '<path d="m12 2 2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2Z"/>',
  printer: '<path d="M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zm12-2h.01"/>',
  school: '<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3 3 9 3 12 0v-5m4-2v6"/>',
  check: '<path d="m5 12 4 4L19 6"/>'
};

function icon(name, className = '') {
  return `<span class="${className}" data-icon="${name}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">${iconShapes[name]}</svg></span>`;
}

document.querySelectorAll('[data-icon]').forEach((placeholder) => {
  placeholder.outerHTML = icon(placeholder.dataset.icon, placeholder.className);
});
document.documentElement.classList.add('js');

const themeButton = document.querySelector('#theme-button');
function showTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.innerHTML = icon(dark ? 'sun' : 'moon');
}
themeButton.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try {
    localStorage.setItem('conecta-seguro-theme', nextTheme);
  } catch {
    // The theme still applies to the current page when storage is unavailable.
  }
  showTheme();
});
showTheme();
themeButton.hidden = false;

const menu = document.querySelector('#menu');
const menuButton = document.querySelector('#menu-button');
function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menuButton.innerHTML = icon(open ? 'close' : 'menu');
}
menuButton.addEventListener('click', () => {
  const opening = !menu.classList.contains('is-open');
  setMenu(opening);
  if (opening) menu.querySelector('a').focus();
});
menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !menu.classList.contains('is-open')) return;
  const section = document.getElementById(link.hash.slice(1));
  setMenu(false);
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.classList.contains('is-open')) return;
  setMenu(false);
  menuButton.focus();
});
window.matchMedia('(max-width: 1020px)').addEventListener('change', () => setMenu(false));
menuButton.hidden = false;

function markCurrentSection() {
  const current = window.location.hash || '#inicio';
  menu.querySelectorAll('a').forEach((link) => {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', markCurrentSection);
markCurrentSection();

document.querySelector('#scam-grid').innerHTML = scams.map((scam) => `
  <details class="scam">
    <summary>
      <span class="icon-tile ${scam.tone}">${icon(scam.icon)}</span>
      <span><strong>${scam.title}</strong><small>${scam.summary}</small></span>
      ${icon('chevron-down')}
    </summary>
    <dl class="scam-body">
      <dt>Como funciona</dt><dd>${scam.how}</dd>
      <dt>Sinais de alerta</dt><dd>${scam.signs}</dd>
      <dt>Exemplo fictício</dt><dd>${scam.example}</dd>
      <dt>Como se proteger</dt><dd>${scam.prevent}</dd>
      <dt>Como agir</dt><dd>${scam.react}</dd>
    </dl>
  </details>`).join('');

const checklist = document.querySelector('#check-items');
const habits = [...checklist.querySelectorAll('input')];
function updateChecklist() {
  const count = habits.filter((habit) => habit.checked).length;
  document.querySelector('#check-count').textContent = `${count} de ${habits.length} hábitos`;
  document.querySelector('#check-progress').value = count;
}
checklist.addEventListener('change', updateChecklist);
window.addEventListener('pageshow', updateChecklist);
updateChecklist();
document.querySelector('#print-button').addEventListener('click', () => window.print());

const topicLinks = {
  golpes: 'Revisar os golpes mais comuns',
  prevencao: 'Revisar os hábitos de proteção',
  simulacoes: 'Praticar com mensagens suspeitas',
  vitima: 'Revisar o que fazer após um golpe'
};
const simulationChoices = ['Sim, há sinais suspeitos.', 'Não há sinais suspeitos nessa situação.'];

function mountActivity({ container, items, kind, startTitle, startCopy, startLabel, nextLabel, finishLabel }) {
  const root = document.querySelector(container);
  const isQuiz = kind === 'Pergunta';
  let current = 0;
  let answered = false;
  let score = 0;
  const reviewTopics = new Set();

  function focusTitle() {
    const title = root.querySelector('h3');
    title.focus({ preventScroll: true });
    const { top, bottom } = title.getBoundingClientRect();
    const headerBottom = document.querySelector('.topbar').getBoundingClientRect().bottom;
    if (top < headerBottom || bottom > window.innerHeight) title.scrollIntoView({ block: 'start' });
  }

  function renderStart() {
    root.innerHTML = `
      <span class="icon-tile ${isQuiz ? 'blue' : 'teal'}">${icon(isQuiz ? 'spark' : 'chat')}</span>
      <h3 class="activity-title" tabindex="-1">${startTitle}</h3>
      <p class="activity-copy">${startCopy}</p>
      <button class="button" type="button" data-action="start">${startLabel}</button>`;
  }

  function renderQuestion() {
    const item = items[current];
    const choices = isQuiz ? item.choices : simulationChoices;
    const prompt = isQuiz ? item.text : 'Você considera esta situação suspeita?';
    const scene = isQuiz ? '' : `
      <div class="message"><strong>${icon(item.icon)} ${item.channel}</strong><blockquote>${item.scene}</blockquote></div>`;
    answered = false;
    root.innerHTML = `
      <div class="activity-top"><span class="fraction">${kind} ${current + 1} de ${items.length}</span><small>${isQuiz ? 'Quiz de segurança digital' : 'Situação fictícia'}</small></div>
      <progress value="${current}" max="${items.length}" aria-label="Respostas registradas"></progress>
      <h3 class="activity-title" id="${root.id}-question" tabindex="-1">${prompt}</h3>
      ${scene}
      <div class="choice-list" role="group" aria-labelledby="${root.id}-question">${choices.map((choice, index) => `
        <button type="button" class="option" data-choice="${index}"><span class="choice-letter" aria-hidden="true">${'ABCD'[index]}</span><span>${choice}</span></button>`).join('')}</div>
      <div class="feedback" role="status"></div>
      <div class="activity-actions" hidden><button type="button" class="button" data-action="next">${current === items.length - 1 ? finishLabel : nextLabel}</button></div>`;
    focusTitle();
  }

  function answer(choice) {
    if (answered) return;
    answered = true;
    const item = items[current];
    const correct = isQuiz ? item.answer : Number(!item.suspicious);
    const hit = choice === correct;
    score += Number(hit);
    if (!hit && isQuiz) reviewTopics.add(item.topic);

    root.querySelectorAll('[data-choice]').forEach((option, index) => {
      option.setAttribute('aria-disabled', 'true');
      option.tabIndex = -1;
      if (index === correct) {
        option.classList.add('is-correct');
        option.querySelector('.choice-letter').innerHTML = icon('check');
      } else if (index === choice) {
        option.classList.add('is-incorrect');
        option.querySelector('.choice-letter').innerHTML = icon('close');
      }
    });
    root.querySelector('progress').value = current + 1;
    const feedback = root.querySelector('.feedback');
    feedback.classList.add(hit ? 'is-correct' : 'is-incorrect');
    const heading = hit ? 'Você acertou!' : 'Veja o que observar';
    const choices = isQuiz ? item.choices : simulationChoices;
    const correction = hit ? '' : `<p><b>Resposta correta.</b> ${choices[correct]}</p>`;
    feedback.innerHTML = `<strong>${heading}</strong>${correction}<p>${item.explanation}</p>`;
    root.querySelector('.activity-actions').hidden = false;
  }

  function renderResults() {
    let title = 'Prática concluída';
    if (isQuiz) {
      if (score <= 3) title = 'Continue aprendendo';
      else if (score <= 6) title = 'Você está no caminho certo';
      else if (score <= 8) title = 'Muito bom';
      else title = 'Excelente conhecimento';
    }
    const recommendations = reviewTopics.size
      ? `<p>Para revisar os temas das perguntas que você errou:</p><ul class="result-links">${[...reviewTopics].map((topic) => `<li><a href="#${topic}">${topicLinks[topic]}</a></li>`).join('')}</ul>`
      : isQuiz ? '<p>Continue praticando com as <a href="#simulacoes">simulações de mensagens suspeitas</a>.</p>' : '<p>Na dúvida, confirme a origem do pedido pelo canal oficial ou com a pessoa que você já conhece.</p>';
    root.innerHTML = `
      <h3 class="activity-title" tabindex="-1">${title}</h3>
      <p class="score">${isQuiz ? `${Math.round(score / items.length * 100)}%` : `${score} de ${items.length}`}</p>
      <p class="activity-copy">${score} de ${items.length} ${score === 1 ? 'resposta correta' : 'respostas corretas'}.</p>
      ${recommendations}
      <div class="activity-actions"><button type="button" class="button" data-action="start">${isQuiz ? 'Refazer o quiz' : 'Praticar novamente'}</button><a href="#inicio" class="button button-secondary">Voltar ao início</a></div>`;
    focusTitle();
  }

  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.choice !== undefined) answer(Number(button.dataset.choice));
    if (button.dataset.action === 'start') {
      current = 0;
      score = 0;
      reviewTopics.clear();
      renderQuestion();
    }
    if (button.dataset.action === 'next' && answered) {
      current += 1;
      if (current === items.length) renderResults();
      else renderQuestion();
    }
  });

  renderStart();
}

mountActivity({
  container: '#quiz-app', items: quizQuestions, kind: 'Pergunta',
  startTitle: 'Pronto para começar?', startCopy: '10 perguntas de múltipla escolha, com resultado e sugestões de estudo no final.',
  startLabel: 'Começar quiz', nextLabel: 'Próxima pergunta', finishLabel: 'Ver meu resultado'
});

mountActivity({
  container: '#sim-app', items: simulations, kind: 'Situação',
  startTitle: 'Pratique com situações do dia a dia', startCopy: 'Analise exemplos que podem aparecer em mensagens, ligações, anúncios e e-mails.',
  startLabel: 'Iniciar simulação', nextLabel: 'Próxima situação', finishLabel: 'Ver resultado da prática'
});
