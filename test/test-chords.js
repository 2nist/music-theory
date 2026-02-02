/**
 * Test suite for chord utilities
 */

const { CHORD_ROWS, getChordIntervals } = require('../lib/chords');

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAIL: ${message}`);
    process.exit(1);
  }
  console.log(`✓ ${message}`);
}

function testGetChordIntervals() {
  console.log('\n📋 Testing getChordIntervals...');
  
  // Test Power Chord (I degree, Power row)
  // Root is 0, 5th is 7
  let intervals = getChordIntervals(0, CHORD_ROWS.POWER);
  assert(intervals.length === 2, 'Power chord has 2 notes');
  assert(intervals[0] === 0, 'Power chord root is 0');
  assert(intervals[1] === 7, 'Power chord 5th is 7');
  
  // Test Triad (I degree, Triad row)
  // Root=0, 3rd=4, 5th=7
  intervals = getChordIntervals(0, CHORD_ROWS.TRIAD);
  assert(intervals.length === 3, 'Triad has 3 notes');
  assert(intervals.join(',') === '0,4,7', 'Major triad is 0,4,7');
  
  // Test iii chord (Dorian, minor)
  // Should be 0,3,7 (minor triad)
  intervals = getChordIntervals(2, CHORD_ROWS.TRIAD);
  assert(intervals.length === 3, 'iii chord is triad');
  assert(intervals[1] === 3, 'iii chord has minor 3rd');
  
  // Test vii° chord (diminished)
  intervals = getChordIntervals(6, CHORD_ROWS.TRIAD);
  assert(intervals.length === 3, 'vii° chord is triad');
  assert(intervals[1] === 3 && intervals[2] === 6, 'vii° is diminished (0-3-6)');
}

testGetChordIntervals();

console.log('\n✅ All chord tests passed!');
