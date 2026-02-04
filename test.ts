import { add, subtract, divide } from './index.js';

// Test add function
console.log('Testing add: 2 + 3 =', add(2, 3));
if (add(2, 3) !== 5) {
  console.error('❌ Add test failed!');
  process.exit(1);
}

// Test subtract function
console.log('Testing subtract: 5 - 3 =', subtract(5, 3));
if (subtract(5, 3) !== 2) {
  console.error('❌ Subtract test failed!');
  process.exit(1);
}

// Test divide function
console.log('Testing divide: 10 / 2 =', divide(10, 2));
if (divide(10, 2) !== 5) {
  console.error('❌ Divide test failed!');
  process.exit(1);
}

console.log('Testing divide: 20 / 4 =', divide(20, 4));
if (divide(20, 4) !== 5) {
  console.error('❌ Divide test failed!');
  process.exit(1);
}

console.log('Testing divide: 9 / 3 =', divide(9, 3));
if (divide(9, 3) !== 3) {
  console.error('❌ Divide test failed!');
  process.exit(1);
}

console.log('✅ All tests passed!');
