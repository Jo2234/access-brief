import assert from 'node:assert/strict';
import { buildReport, classify } from '../app/model.mjs';
import { examples, training } from '../app/corpus.mjs';

// Synthetic QA cases written separately from the training examples. They are
// small and purpose-built. They do not estimate performance on public reports.
const evaluation = [
  ['path', 'A heap of cardboard blocks the walkway outside the library.'],
  ['path', 'Parked cycles and a van occupy the full width of the sidewalk.'],
  ['path', 'A tree branch fell across the pedestrian footpath near the fountain.'],
  ['path', 'A blocked pavement forces a wheelchair user around the barrier into the road.'],
  ['lift', 'The elevator on floor four has a fault and is stuck with doors shut.'],
  ['lift', 'The station lift is broken and there is no way to get up from this platform.'],
  ['lift', 'The elevator call button on the concourse is flashing but the lift never comes.'],
  ['lift', 'I could not get to floor three as the lift was offline for maintenance.'],
  ['entrance', 'A wheelchair cannot get over the raised threshold at the side doorway.'],
  ['entrance', 'The door push plate at the front entrance responds but does not release the door.'],
  ['entrance', 'The entrance ramp has no handrail by the lobby.'],
  ['entrance', 'The main entrance door is locked and the alternative entrance has a high step.'],
  ['crossing', 'At Village Road junction, the walk light is dark and no countdown appears.'],
  ['crossing', 'The beeper for the pedestrian signal at the crossing disappeared this week.'],
  ['crossing', 'The button at the intersection is stuck and the crosswalk signal stays red.'],
  ['crossing', 'The green man disappears well before I can cross the road.'],
  ['sign', 'The arrows on the corridor signs point towards a dead end instead of the toilet.'],
  ['sign', 'The sign above the walkway has faded lettering so I could not read the directions.'],
  ['sign', 'The site map has no wayfinding arrows for the step-free path.'],
  ['sign', 'There is no tactile signage or directory showing the route to the washrooms.'],
  [null, 'Something went wrong here.'],
  [null, 'Yesterday was difficult.'],
  [null, 'My coat is blue and it rained.'],
  [null, 'Help'],
  [null, 'Lift?'],
  [null, 'Side door']
];

const trainingTexts = new Set(Object.values(training).flat());
let correct = 0;
let misses = 0;
let misroutes = 0;
let reviewHits = 0;
for (const [expected, text] of evaluation) {
  assert.ok(!trainingTexts.has(text), 'No exact train/evaluation overlap');
  const predicted = classify(text).suggestion;
  console.log((expected === predicted ? 'PASS' : 'MISS') +
    ' | expected=' + (expected ?? 'review') + ' actual=' + (predicted ?? 'review') + ' | ' + text);
  if (expected && expected === predicted) correct++;
  if (expected && !predicted) misses++;
  if (predicted && expected !== predicted) misroutes++;
  if (!expected && !predicted) reviewHits++;
}
console.log('Covered labels: ' + correct + '/20; deferred labeled reports: ' + misses +
  '; incorrect routes: ' + misroutes + '; review checks: ' + reviewHits + '/6.');
assert.ok(correct >= 17);
assert.equal(misroutes, 0);
assert.equal(reviewHits, 6);

assert.deepEqual(examples.map(({ report }) => classify(report).suggestion), ['lift', 'path', 'sign', null]);
assert.equal(classify('').suggestion, null);
assert.equal(classify('请帮我查看这个问题').suggestion, null);
const equalScores = classify('zebra').scores.map(({ share }) => share);
assert.ok(equalScores.every(score => score === 0.2));
assert.equal(buildReport({ category: 'lift', text: '  ', location: '' }), '');
assert.equal(buildReport({ category: 'bogus', text: 'Broken lift', location: '' }), '');
assert.match(buildReport({ category: 'lift', text: '<script>literal</script>', location: '' }), /Location: To confirm\n\nOriginal description\n<script>literal<\/script>/);
console.log('PASS four examples, empty and unsupported input, equal unknown scores, invalid reviews and literal report export.');
