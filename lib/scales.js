/**
 * @2nist/music-theory - Scale utilities
 */

const SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11]; // Major scale intervals

const SCALE_MODES = {
  MAJOR: 0,        // Ionian
  DORIAN: 1,       // ii mode
  PHRYGIAN: 2,     // iii mode
  LYDIAN: 3,       // IV mode
  MIXOLYDIAN: 4,   // V mode (dominant)
  AEOLIAN: 5,      // vi mode (natural minor)
  LOCRIAN: 6,      // vii mode
};

const MODE_NAMES = {
  0: "Ionian (Major)",
  1: "Dorian",
  2: "Phrygian",
  3: "Lydian",
  4: "Mixolydian",
  5: "Aeolian (Natural Minor)",
  6: "Locrian",
};

/**
 * Generate scale intervals for a given mode
 * @param {number} modeIndex - Mode (0-6)
 * @returns {Array} Semitone intervals for the mode
 */
function getScaleIntervals(modeIndex = SCALE_MODES.MAJOR) {
  const intervals = [];
  for (let i = 0; i < 7; i++) {
    let scaleIdx = (modeIndex + i) % 7;
    let octave = Math.floor((modeIndex + i) / 7);
    intervals.push(SCALE_INTERVALS[scaleIdx] + octave * 12);
  }
  return intervals.map((i, idx) => idx === 0 ? 0 : i - intervals[0]);
}

/**
 * Transpose a scale by semitones
 * @param {Array} intervals - Scale intervals
 * @param {number} semitones - Number of semitones to transpose
 * @returns {Array} Transposed intervals
 */
function transposeScale(intervals, semitones) {
  return intervals.map(i => i + semitones);
}

/**
 * Get scale degree (1-7) note name relative to root
 * @param {number} degreeIndex - Scale degree (0-6 for I, ii, iii, IV, V, vi, vii°)
 * @param {string} rootNote - Root note (C, D, E, F, G, A, B)
 * @returns {string} Note at that scale degree
 */
function getScaleDegreeNote(degreeIndex, rootNote) {
  const notes = ["C", "D", "E", "F", "G", "A", "B"];
  const rootIdx = notes.indexOf(rootNote.toUpperCase());
  if (rootIdx === -1) return null;
  
  const noteIdx = (rootIdx + degreeIndex) % 7;
  return notes[noteIdx];
}

/**
 * Get all notes in a scale
 * @param {string} root - Root note (C, D, E, etc.)
 * @param {number} modeIndex - Mode (0-6)
 * @returns {Array} Note names in the scale
 */
function getScaleNotes(root, modeIndex = SCALE_MODES.MAJOR) {
  const notes = [];
  for (let i = 0; i < 7; i++) {
    notes.push(getScaleDegreeNote(i, root));
  }
  return notes;
}

module.exports = {
  SCALE_INTERVALS,
  SCALE_MODES,
  MODE_NAMES,
  getScaleIntervals,
  transposeScale,
  getScaleDegreeNote,
  getScaleNotes,
};
