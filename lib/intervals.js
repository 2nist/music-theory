/**
 * @2nist/music-theory - Interval utilities
 */

const INTERVAL_NAMES = {
  0: "Unison",
  1: "Minor 2nd",
  2: "Major 2nd",
  3: "Minor 3rd",
  4: "Major 3rd",
  5: "Perfect 4th",
  6: "Tritone",
  7: "Perfect 5th",
  8: "Minor 6th",
  9: "Major 6th",
  10: "Minor 7th",
  11: "Major 7th",
  12: "Octave",
};

const INTERVAL_QUALITIES = {
  0: { quality: "perfect", number: 1 },
  1: { quality: "minor", number: 2 },
  2: { quality: "major", number: 2 },
  3: { quality: "minor", number: 3 },
  4: { quality: "major", number: 3 },
  5: { quality: "perfect", number: 4 },
  6: { quality: "augmented", number: 4 },
  7: { quality: "perfect", number: 5 },
  8: { quality: "minor", number: 6 },
  9: { quality: "major", number: 6 },
  10: { quality: "minor", number: 7 },
  11: { quality: "major", number: 7 },
  12: { quality: "perfect", number: 8 },
};

/**
 * Get interval name from semitone distance
 * @param {number} semitones - Number of semitones (0-12)
 * @returns {string} Interval name (e.g., "Major 3rd")
 */
function getIntervalName(semitones) {
  const normalized = semitones % 12;
  return INTERVAL_NAMES[normalized] || "unknown";
}

/**
 * Get interval quality and number
 * @param {number} semitones - Number of semitones (0-12)
 * @returns {Object} {quality, number}
 */
function getIntervalQuality(semitones) {
  const normalized = semitones % 12;
  return INTERVAL_QUALITIES[normalized] || { quality: "unknown", number: 0 };
}

/**
 * Calculate semitone distance between two notes
 * @param {number} note1 - MIDI note number
 * @param {number} note2 - MIDI note number
 * @returns {number} Semitone distance (can be negative)
 */
function getSemitoneDistance(note1, note2) {
  return note2 - note1;
}

/**
 * Check if interval is consonant (perfect, major, minor)
 * @param {number} semitones - Number of semitones
 * @returns {boolean}
 */
function isConsonant(semitones) {
  const normalized = semitones % 12;
  // Unison, 3rd, 4th, 5th, 6th, octave are consonant
  return [0, 3, 4, 5, 7, 8, 9, 12].includes(normalized);
}

/**
 * Check if interval is dissonant
 * @param {number} semitones - Number of semitones
 * @returns {boolean}
 */
function isDissonant(semitones) {
  return !isConsonant(semitones);
}

module.exports = {
  INTERVAL_NAMES,
  INTERVAL_QUALITIES,
  getIntervalName,
  getIntervalQuality,
  getSemitoneDistance,
  isConsonant,
  isDissonant,
};
