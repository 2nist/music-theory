/**
 * @2nist/music-theory
 * Unified music theory utilities for chord/scale generation and harmony
 */

const chords = require('./chords');
const scales = require('./scales');
const intervals = require('./intervals');

module.exports = {
  // Re-export all chord utilities
  ...chords,
  
  // Export scales module
  scales: {
    SCALE_INTERVALS: scales.SCALE_INTERVALS,
    SCALE_MODES: scales.SCALE_MODES,
    MODE_NAMES: scales.MODE_NAMES,
    getScaleIntervals: scales.getScaleIntervals,
    transposeScale: scales.transposeScale,
    getScaleDegreeNote: scales.getScaleDegreeNote,
    getScaleNotes: scales.getScaleNotes,
  },
  
  // Export intervals module
  intervals: {
    INTERVAL_NAMES: intervals.INTERVAL_NAMES,
    INTERVAL_QUALITIES: intervals.INTERVAL_QUALITIES,
    getIntervalName: intervals.getIntervalName,
    getIntervalQuality: intervals.getIntervalQuality,
    getSemitoneDistance: intervals.getSemitoneDistance,
    isConsonant: intervals.isConsonant,
    isDissonant: intervals.isDissonant,
  },
};
