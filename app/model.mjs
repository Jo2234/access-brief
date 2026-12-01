import { categories, training } from './corpus.mjs';

const stopWords = new Set([
  'the', 'a', 'an', 'is', 'are', 'be', 'was', 'has', 'have', 'had', 'can', 'been', 'being',
  'at', 'to', 'of', 'in', 'for', 'on', 'from', 'it', 'its', 'as', 'by', 'and', 'or', 'that',
  'with', 'after', 'before', 'when', 'there', 'here', 'near', 'this', 'only', 'all', 'into',
  'i', 'my', 'we', 'our', 'they', 'people', 'says', 'does', 'do', 'doesn', 't', 'will'
]);

function tokenize(text) {
  const tokens = text.normalize('NFKC').toLowerCase().match(/[a-z]+/g) ?? [];
  return tokens
    .filter(word => word.length > 1 && !stopWords.has(word))
    .map(word => word.length >= 5 && /[^s]s$/.test(word) ? word.slice(0, -1) : word);
}

export function fit(corpus) {
  const vocabulary = new Set();
  const classes = Object.entries(corpus).map(([id, documents]) => {
    const counts = new Map();
    let total = 0;
    for (const text of documents) {
      for (const word of new Set(tokenize(text))) {
        vocabulary.add(word);
        counts.set(word, (counts.get(word) ?? 0) + 1);
        total++;
      }
    }
    return { id, counts, total };
  });
  return { classes, vocabulary };
}

const trained = fit(training);

export function classify(text, model = trained) {
  const words = [...new Set(tokenize(text))];
  const known = words.filter(word => model.vocabulary.has(word));
  const logLikelihood = (entry, word) =>
    Math.log((1 + (entry.counts.get(word) ?? 0)) / (entry.total + model.vocabulary.size));

  // Balanced training groups permit a uniform class prior.
  const ranked = model.classes.map(entry => ({
    id: entry.id,
    logScore: known.reduce((sum, word) => sum + logLikelihood(entry, word), 0)
  })).sort((a, b) => b.logScore - a.logScore);

  const [winner, runnerUp] = ranked.map(entry => model.classes.find(item => item.id === entry.id));
  const weights = ranked.map(entry => Math.exp(entry.logScore - ranked[0].logScore));
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const scores = ranked.map(({ id }, index) => ({ id, share: weights[index] / totalWeight }));
  const cues = known
    .map(word => ({ word, impact: logLikelihood(winner, word) - logLikelihood(runnerUp, word) }))
    .filter(cue => cue.impact >= 0.3)
    .sort((a, b) => b.impact - a.impact);

  const needsReview = known.length < 3 || cues.length < 2 || scores[0].share < 0.55 ||
    scores[0].share - scores[1].share < 0.22 || known.length / Math.max(words.length, 1) < 0.2;
  return {
    suggestion: needsReview ? null : winner.id,
    scores, cues: cues.slice(0, 5).map(({ word }) => word),
    knownCount: known.length, wordCount: words.length
  };
}

export function buildReport({ text, location, category }) {
  const selected = categories.find(item => item.id === category);
  if (!selected || !text.trim()) return '';
  return [
    'ACCESSIBILITY REPORT',
    'Category: ' + selected.label,
    'Suggested team: ' + selected.route,
    'Location: ' + (location.trim() || 'To confirm'),
    '',
    'Original description',
    text.trim(),
    '',
    'Before sending: ' + selected.detail
  ].join('\n');
}
