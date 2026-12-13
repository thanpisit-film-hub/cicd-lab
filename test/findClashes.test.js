const test = require('node:test');
const assert = require('node:assert/strict');
const { findClashes } = require('../src/findClashes');

const session = (start, end) => ({
  room: '301',
  day: 'Mon',
  start,
  end
});

test('no sessions return an empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room return exactly one pair', () => {
  const a = session(540, 660);
  const b = session(600, 720);

  assert.deepEqual(findClashes([a, b]), [[a, b]]);
});

test('09:00-10:00 and 10:00-11:00 do not clash', () => {
  const a = session(540, 600);
  const b = session(600, 660);

  assert.deepEqual(findClashes([a, b]), []);
});

test('each clash appears once, without the reverse pair', () => {
  const a = session(660, 840);
  const b = session(540, 720);
  const c = session(600, 780);

  const sessions = Object.freeze([a, b, c]);

  assert.deepEqual(
    findClashes(sessions),
    [[a, b], [a, c], [b, c]]
  );
});
