const menu = document.querySelector('.menu');

menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.open = false;
    document.querySelector(link.hash).focus({ preventScroll: true });
  });
});

menu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = [...new Set(navLinks.map(link => document.querySelector(link.hash)))];
let framePending = false;

function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  const progress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;
  document.documentElement.style.setProperty('--progress', progress);
  const current = sections.filter(section => section.getBoundingClientRect().top <= 115).at(-1);
  navLinks.forEach(link => {
    if (current && link.hash === '#' + current.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  framePending = false;
}

function scheduleScrollUpdate() {
  if (!framePending) {
    framePending = true;
    requestAnimationFrame(updateScroll);
  }
}

addEventListener('scroll', scheduleScrollUpdate, { passive: true });
addEventListener('resize', scheduleScrollUpdate);
document.addEventListener('toggle', scheduleScrollUpdate, true);
updateScroll();

const microControls = document.querySelector('.micro-controls');
const microButtons = [...microControls.querySelectorAll('button')];
function selectMicroPanel(selected) {
  microButtons.forEach(button => {
    const active = button === selected;
    button.setAttribute('aria-pressed', String(active));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  });
  scheduleScrollUpdate();
}

microButtons.forEach(button => button.addEventListener('click', () => selectMicroPanel(button)));
microControls.hidden = false;
selectMicroPanel(microButtons[0]);

const quiz = document.getElementById('knowledge');
const questions = [...quiz.querySelectorAll('fieldset')];
const quizProgress = document.getElementById('quiz-progress');
const resetButton = document.getElementById('quiz-reset');

function updateQuizProgress() {
  const answered = questions.filter(question => question.querySelector('input:checked')).length;
  quizProgress.textContent = `${answered} of ${questions.length} answered`;
}

questions.forEach(question => {
  question.querySelector('.quiz-explanation').hidden = true;
  question.addEventListener('change', event => {
    const correct = event.target.value === question.dataset.answer;
    const feedback = question.querySelector('.feedback');
    feedback.replaceChildren();
    const status = document.createElement('strong');
    status.textContent = correct ? 'Correct. ' : 'Try again. ';
    const explanation = question.querySelector('.quiz-explanation p');
    feedback.append(status);
    if (correct) {
      const copy = explanation.cloneNode(true);
      copy.firstElementChild.remove();
      feedback.append(...copy.childNodes);
    } else {
      const hints = {
        q1: 'Think about what the survey asked participants to report.',
        q2: 'Think about what researchers can measure using hypothetical menus.',
        q3: 'Look for a conclusion that reflects the limits of the research.'
      };
      feedback.append(hints[event.target.name]);
    }
    updateQuizProgress();
    scheduleScrollUpdate();
  });
});

quiz.addEventListener('reset', () => {
  questions.forEach(question => question.querySelector('.feedback').replaceChildren());
  requestAnimationFrame(() => {
    updateQuizProgress();
    questions[0].querySelector('input').focus();
    scheduleScrollUpdate();
  });
});

quizProgress.hidden = false;
resetButton.hidden = false;
updateQuizProgress();

const outcomeChart = document.querySelector('.outcome-figure');
const outcomeBars = [...outcomeChart.querySelectorAll('.outcome-bar')];
const outcomeReading = outcomeChart.querySelector('.outcome-reading');
const outcomeTitle = outcomeReading.querySelector('.outcome-reading-title');
const outcomeNote = outcomeReading.querySelector('.outcome-reading-note');
let selectedOutcome = outcomeBars[0];

function showOutcome(bar) {
  outcomeTitle.textContent = `${bar.querySelector('.outcome-label').textContent} · ${bar.querySelector('strong').textContent} reported better`;
  outcomeNote.textContent = document.getElementById(bar.getAttribute('aria-describedby')).textContent;
}

outcomeBars.forEach(bar => {
  bar.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') showOutcome(bar);
  });
  bar.addEventListener('pointerleave', () => {
    showOutcome(outcomeBars.includes(document.activeElement) ? document.activeElement : selectedOutcome);
  });
  bar.addEventListener('focus', () => showOutcome(bar));
  bar.addEventListener('blur', () => showOutcome(selectedOutcome));
  bar.addEventListener('click', () => {
    selectedOutcome.setAttribute('aria-pressed', 'false');
    selectedOutcome = bar;
    selectedOutcome.setAttribute('aria-pressed', 'true');
    showOutcome(bar);
  });
});

showOutcome(selectedOutcome);
outcomeChart.classList.add('outcome-ready');
outcomeChart.querySelector('.outcome-help').hidden = false;
outcomeReading.hidden = false;
