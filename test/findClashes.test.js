const test = require('node:test');
const assert = require('node:assert/strict');
const { findClashes } = require('../src/findClashes');

const at = (startHour, endHour) => ({
  room: '301',
  day: 'Mon',
  start: startHour * 60,
  end: endHour * 60
});

test('no sessions return an empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room return exactly one pair', () => {
  const a = at(9, 11);
  const b = at(10, 12);

  assert.deepEqual(findClashes([a, b]), [[a, b]]);
});

test('back-to-back sessions from 09:00-10:00 and 10:00-11:00 do not clash', () => {
  assert.deepEqual(findClashes([at(9, 10), at(10, 11)]), []);
});

test('each clashing pair appears once without its reverse', () => {
  const a = at(9, 12);
  const b = at(10, 13);
  const c = at(11, 14);

  assert.deepEqual(
    findClashes([a, b, c]),
    [[a, b], [a, c], [b, c]]
  );
});
