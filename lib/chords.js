/**
 * @2nist/music-theory - Chord utilities
 * 
 * Provides diatonic chord generation, interval calculation, and chord quality analysis.
 * Extracted from PowerTrioArranger/PT4EGMDM4L for reuse across projects.
 */

const SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11]; // Major scale intervals (semitones)

const CHORD_ROWS = {
  POWER: 0,     // Root + 5th
  TRIAD: 1,     // Root + 3rd + 5th
  SEVENTH: 2,   // Root + 3rd + 5th + 7th
  NINTH: 3,     // Root + 3rd + 5th + 7th + 9th
  ALTERED: 4,   // Modal interchange (swap 3rd) + 7th
};

const CHORD_NAMES = {
  0: "Power",
  1: "Triad",
  2: "Seventh",
  3: "Ninth",
  4: "Altered",
};

/**
 * Get chord intervals (semitone offsets) for a diatonic degree and complexity row.
 * 
 * @param {number} degreeIndex - Scale degree (0-6 for I, ii, iii, IV, V, vi, vii°)
 * @param {number} rowIndex - Chord complexity row (0-4)
 * @returns {Array} Semitone intervals from root [0, 4, 7, ...]
 * 
 * @example
 * // Get a diatonic iii chord (E in C major)
 * getChordIntervals(2, CHORD_ROWS.TRIAD) // [0, 3, 7] = E-G-B
 */
function getChordIntervals(degreeIndex, rowIndex) {
  // Build 2-octave stack of diatonic pitches from this degree
  let diatonicStack = [];
  for (let i = 0; i < 14; i++) {
    let scaleIndex = (degreeIndex + i) % 7;
    let octave = Math.floor((degreeIndex + i) / 7);
    diatonicStack.push(SCALE_INTERVALS[scaleIndex] + octave * 12);
  }

  let rootPitch = diatonicStack[0];

  // Select indices based on chord complexity row
  // Indices correspond to: [Root, 3rd, 5th, 7th, 9th, 11th, 13th]
  let indices = [];

  switch (rowIndex) {
    case CHORD_ROWS.POWER:
      indices = [0, 4]; // 1, 5
      break;
    case CHORD_ROWS.TRIAD:
      indices = [0, 2, 4]; // 1, 3, 5
      break;
    case CHORD_ROWS.SEVENTH:
      indices = [0, 2, 4, 6]; // 1, 3, 5, 7
      break;
    case CHORD_ROWS.NINTH:
      indices = [0, 2, 4, 6, 8]; // 1, 3, 5, 7, 9
      break;
    case CHORD_ROWS.ALTERED:
      // Modal interchange: swap 3rd quality + flatten 7th for dominant sound
      indices = [0, 2, 4, 6];
      break;
    default:
      indices = [0, 2, 4];
  }

  // Convert to semitone intervals
  let intervals = indices.map((idx) => diatonicStack[idx] - rootPitch);

  // Apply modal interchange logic (row 4)
  if (rowIndex === CHORD_ROWS.ALTERED) {
    // Swap 3rd: major ↔ minor
    let thirdIdx = intervals.findIndex((i) => i === 3 || i === 4);
    if (thirdIdx !== -1) {
      intervals[thirdIdx] = intervals[thirdIdx] === 3 ? 4 : 3;
    }

    // Flatten 7th for dominant sound (blues/rock standard)
    let seventhIdx = intervals.findIndex((i) => i === 11);
    if (seventhIdx !== -1) {
      intervals[seventhIdx] = 10;
    }
  }

  return intervals;
}

/**
 * Analyze a chord object and return its quality (major, minor, dominant, etc.)
 * @param {Object} chordObject - {root, quality, notes, voicing_spread, inversion}
 * @returns {string} Chord quality name
 */
function analyzeChordQuality(chordObject) {
  if (!chordObject || !chordObject.quality) return "unknown";
  
  // Map internal quality to music theory name
  const qualityMap = {
    "maj": "major",
    "min": "minor",
    "dom": "dominant",
    "dim": "diminished",
    "aug": "augmented",
  };
  
  return qualityMap[chordObject.quality] || chordObject.quality;
}

/**
 * Get all possible chord voicings for a given root and quality
 * @param {string} root - Note name (C, D, E, F, G, A, B)
 * @param {string} quality - Chord quality (maj, min, dom, dim, aug)
 * @returns {Array} Array of voicing options
 */
function getVoicings(root, quality) {
  // This is a placeholder; expand based on your voicing preferences
  return [
    { spread: 0, name: "root position", inversion: 0 },
    { spread: 1, name: "first inversion", inversion: 1 },
    { spread: 2, name: "second inversion", inversion: 2 },
  ];
}

module.exports = {
  SCALE_INTERVALS,
  CHORD_ROWS,
  CHORD_NAMES,
  getChordIntervals,
  analyzeChordQuality,
  getVoicings,
};
