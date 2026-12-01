import { categories, examples } from './corpus.mjs';
import { buildReport, classify } from './model.mjs';

const element = id => document.getElementById(id);
const description = element('description');
const location = element('location');
const category = element('category');
const handoff = element('handoff');
const copy = element('copy');
const copyStatus = element('copy-status');

function updateReport() {
  const selected = categories.find(item => item.id === category.value);
  const report = buildReport({ text: description.value, location: location.value, category: category.value });
  element('route').textContent = selected ? 'Suggested team: ' + selected.route : '';
  handoff.textContent = report;
  copy.disabled = !report;
  element('preview').hidden = !report;
  copyStatus.textContent = '';
}

function resetReview() {
  element('count').textContent = description.value.length + ' / 1500';
  description.setCustomValidity('');
  element('result').hidden = true;
  element('empty').hidden = false;
  element('analysis-status').textContent = '';
  element('explanation').open = false;
  element('preview').open = false;
  category.value = '';
  updateReport();
}

function scoreLabel(share) {
  if (share < 0.001) return '<0.1';
  if (share > 0.999) return '>99.9';
  return (share * 100).toFixed(1);
}

function line(tag, text, className) {
  const item = document.createElement(tag);
  item.textContent = text;
  if (className) item.className = className;
  return item;
}

for (const item of categories) {
  category.append(new Option(item.label, item.id));
}
for (const example of examples) {
  const button = line('button', example.label, 'sample');
  button.type = 'button';
  button.addEventListener('click', () => {
    description.value = example.report;
    location.value = example.location;
    resetReview();
    description.focus();
  });
  element('examples').append(button);
}

description.addEventListener('input', resetReview);
location.addEventListener('input', updateReport);
category.addEventListener('change', updateReport);
element('clear').addEventListener('click', () => {
  element('input-form').reset();
  resetReview();
  description.focus();
});

element('input-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!description.value.trim()) {
    description.setCustomValidity('Describe the accessibility issue first.');
    description.reportValidity();
    return;
  }
  const result = classify(description.value);
  const suggested = categories.find(item => item.id === result.suggestion);
  element('analysis-status').textContent = suggested ? 'Suggestion ready' : 'Needs human review';
  element('analysis-status').dataset.state = suggested ? 'ready' : 'review';
  element('suggestion').textContent = suggested?.label ?? 'Choose a category';
  element('feedback').textContent = suggested
    ? 'Check the original description and confirm the category below.'
    : 'The wording is too sparse or fits multiple categories. Add details or choose a category yourself.';
  element('cues').replaceChildren(...(result.cues.length
    ? result.cues.map(word => line('span', word, 'cue'))
    : [line('span', 'No strong word cues')]));
  element('scores').replaceChildren(...result.scores.map(score => {
    const row = line('li', '');
    row.append(line('span', categories.find(item => item.id === score.id).label),
      line('span', scoreLabel(score.share)));
    return row;
  }));
  element('empty').hidden = true;
  element('result').hidden = false;
  element('explanation').open = Boolean(suggested);
  category.value = '';
  updateReport();
});

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(handoff.textContent);
    copyStatus.textContent = 'Copied to clipboard.';
  } catch {
    element('preview').open = true;
    copyStatus.textContent = 'Clipboard unavailable. Select and copy the report text below.';
  }
});

document.querySelector('.about-link').addEventListener('click', () => { element('how').open = true; });
