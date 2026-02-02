# @2nist/music-theory

Music theory utilities for chord/scale generation, interval calculation, and composition rules.

Extracted from [PowerTrioArranger](https://github.com/2nist/PowerTrioArranger) and [PT4EGMDM4L](https://github.com/2nist/PT4EGMDM4L) for reuse across projects.

## Installation

```bash
npm install @2nist/music-theory
```

## Core Modules

### Chords

Generate diatonic chords from scale degrees with varying complexity.

```javascript
const { CHORD_ROWS, getChordIntervals } = require('@2nist/music-theory');

// Get a diatonic iii chord (E-G-B in C major)
const intervals = getChordIntervals(2, CHORD_ROWS.TRIAD);
// [0, 3, 7]

// All complexity rows available:
// POWER (1-5), TRIAD (1-3-5), SEVENTH (1-3-5-7), NINTH (1-3-5-7-9), ALTERED (mode mixture)
```

### Scales

Work with scale modes and transposition.

```javascript
const scales = require('@2nist/music-theory').scales;

// Get Dorian mode intervals
scales.getScaleIntervals(scales.SCALE_MODES.DORIAN);
// [0, 2, 3, 5, 7, 9, 10]

// Get all scale notes
scales.getScaleNotes('C', scales.SCALE_MODES.MAJOR);
// ['C', 'D', 'E', 'F', 'G', 'A', 'B']
```

### Intervals

Analyze intervals and consonance.

```javascript
const intervals = require('@2nist/music-theory').intervals;

intervals.getIntervalName(4);      // "Major 3rd"
intervals.isConsonant(4);           // true
intervals.isDissonant(6);           // true (tritone)
```

## API Reference

### Chord Functions

- `getChordIntervals(degreeIndex: number, rowIndex: number): Array`
  - Returns semitone intervals for a chord at given scale degree and complexity
  - degreeIndex: 0-6 (I, ii, iii, IV, V, vi, vii°)
  - rowIndex: 0-4 (Power, Triad, Seventh, Ninth, Altered)

- `analyzeChordQuality(chordObject: Object): string`
  - Returns chord quality name (major, minor, dominant, etc.)

- `getVoicings(root: string, quality: string): Array`
  - Returns voicing options for a chord

### Scale Functions

- `getScaleIntervals(modeIndex: number): Array`
  - Returns semitone intervals for a mode
  
- `transposeScale(intervals: Array, semitones: number): Array`
  - Transpose scale by semitones

- `getScaleNotes(root: string, modeIndex: number): Array`
  - Get all note names in a scale

### Interval Functions

- `getIntervalName(semitones: number): string`
  - Get human-readable interval name

- `isConsonant(semitones: number): boolean`
  - Check if interval is consonant (pleasant sounding)

- `isDissonant(semitones: number): boolean`
  - Check if interval is dissonant

## Related Projects

- [PowerTrioArranger](https://github.com/2nist/PowerTrioArranger) - Max for Live composable music system
- [PT4EGMDM4L](https://github.com/2nist/PT4EGMDM4L) - Companion Max system using shared architecture

## License

MIT
