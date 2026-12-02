const test = require('node:test');
const assert = require('node:assert');
const { lineArc } = require('./');

test('a closed bearing returns one more point than the step count', () => {
  const ring = lineArc([0, 0], 1, 10, 10, { steps: 4 });
  const coords = ring.geometry.coordinates;
  assert.equal(coords.length, 5);
  assert.deepEqual(coords[0], coords[4]);
});
