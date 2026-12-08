const form = document.querySelector('#chat');
const question = document.querySelector('#question');
const region = document.querySelector('#response');
const status = document.querySelector('#status');
const answer = document.querySelector('#answer');
const answeredQuestion = document.querySelector('#answered-question');
const sources = document.querySelector('#sources');
const sourceSection = document.querySelector('#source-section');
const responseState = document.querySelector('#response-state');
const emptyState = document.querySelector('#empty-state');
const submitButton = form.querySelector('button');
const buttonLabel = submitButton.querySelector('.button-label');
const courseButtons = document.querySelectorAll('.course-card');

function clearCourseSelection() {
  courseButtons.forEach(button => {
    button.classList.remove('is-selected');
    button.removeAttribute('aria-pressed');
  });
}

document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => {
    clearCourseSelection();
    question.value = button.dataset.question;
    if (button.classList.contains('course-card')) {
      button.classList.add('is-selected');
      button.setAttribute('aria-pressed', 'true');
    }
    question.focus();
  });
});
question.addEventListener('input', clearCourseSelection);

function showSource(source, index) {
  const article = document.createElement('details');
  article.className = 'source';
  article.open = index === 0;
  const summary = document.createElement('summary');
  summary.textContent = source.chunk_id + ' · ' + source.section;
  const body = document.createElement('div');
  body.className = 'source-body';
  const passage = document.createElement('p');
  passage.textContent = source.text;
  const metadata = document.createElement('span');
  metadata.className = 'source-meta';
  metadata.textContent = 'Source version: ' + source.version;
  const link = document.createElement('a');
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Verify in the official catalog';
  body.append(passage, metadata, link);
  article.append(summary, body);
  sources.append(article);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (region.getAttribute('aria-busy') === 'true') return;
  const submittedQuestion = question.value;
  submitButton.disabled = true;
  region.setAttribute('aria-busy', 'true');
  region.classList.remove('is-error');
  region.classList.add('is-loading');
  buttonLabel.textContent = 'Finding evidence…';
  responseState.textContent = 'RETRIEVING & GENERATING';
  status.textContent = 'Finding relevant passages and generating a source-supported answer…';
  emptyState.hidden = true;
  answer.hidden = true;
  answeredQuestion.hidden = true;
  sourceSection.hidden = true;
  answer.textContent = '';
  sources.replaceChildren();
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({question: submittedQuestion})
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(typeof data.detail === 'string' ? data.detail : 'Please check your question and try again.');
    }
    answeredQuestion.textContent = submittedQuestion;
    answeredQuestion.hidden = false;
    answer.textContent = data.answer;
    answer.hidden = false;
    responseState.textContent = 'ANSWER READY';
    status.textContent = 'Compare the answer with the passages below and verify important details in the catalog.';
    data.sources.forEach(showSource);
    document.querySelector('#source-count').textContent = data.sources.length + ' passages';
    sourceSection.hidden = false;
  } catch (error) {
    region.classList.add('is-error');
    responseState.textContent = 'TRY AGAIN';
    status.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    region.setAttribute('aria-busy', 'false');
    region.classList.remove('is-loading');
    buttonLabel.textContent = 'Find an answer';
  }
});

const courseSearch = document.querySelector('#course-search');
courseSearch.addEventListener('input', () => {
  const search = courseSearch.value.toLowerCase().replace(/\s+/g, '');
  let visible = 0;
  courseButtons.forEach(button => {
    const text = button.textContent.toLowerCase().replace(/\s+/g, '');
    button.hidden = !text.includes(search);
    if (!button.hidden) visible += 1;
  });
  document.querySelector('#course-list-count').textContent = visible + ' of ' + courseButtons.length + ' courses';
  document.querySelector('#no-courses').hidden = visible !== 0;
});
