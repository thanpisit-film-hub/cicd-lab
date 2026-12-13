const { hasClash } = require('./clash');

function findClashes(sessions) {
  const pairs = [];

  for (let i = 0; i < sessions.length; i++) {
    // Only check later sessions to avoid self-pairs and reversed pairs.
    for (let j = i + 1; j < sessions.length; j++) {
      const a = sessions[i];
      const b = sessions[j];

      if (hasClash(a, b)) {
        pairs.push([a, b]);
      }
    }
  }

  return pairs;
}

module.exports = { findClashes };
