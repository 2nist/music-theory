#!/usr/bin/env node

/**
 * Run all module tests
 */

const fs = require('fs');
const path = require('path');

const testDir = __dirname;
const testFiles = fs.readdirSync(testDir)
  .filter(f => f.startsWith('test-') && f.endsWith('.js'))
  .sort();

console.log(`\n🧪 Running ${testFiles.length} test suites...\n`);

for (const file of testFiles) {
  const filePath = path.join(testDir, file);
  console.log(`\n📄 ${file}`);
  console.log('─'.repeat(50));
  require(filePath);
}

console.log('\n' + '═'.repeat(50));
console.log('✅ All tests passed!');
console.log('═'.repeat(50));
