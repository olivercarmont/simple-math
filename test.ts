import { add, subtract, multiply } from './index';

function test(name: string, fn: () => void) {
  try {
    fn();
    console.log(`✓ ${name}`);
  } catch (error) {
    console.error(`✗ ${name}`);
    console.error(error);
    process.exit(1);
  }
}

function assertEquals(actual: any, expected: any) {
  if (actual !== expected) {
    throw new Error(`Expected ${expected} but got ${actual}`);
  }
}

// Test add function
test('add(2, 3) should return 5', () => {
  assertEquals(add(2, 3), 5);
});

test('add(0, 0) should return 0', () => {
  assertEquals(add(0, 0), 0);
});

// Test subtract function
test('subtract(5, 2) should return 3', () => {
  assertEquals(subtract(5, 2), 3);
});

test('subtract(0, 0) should return 0', () => {
  assertEquals(subtract(0, 0), 0);
});

// Test multiply function
test('multiply(4, 5) should return 20', () => {
  assertEquals(multiply(4, 5), 20);
});

test('multiply(3, 7) should return 21', () => {
  assertEquals(multiply(3, 7), 21);
});

test('multiply(0, 5) should return 0', () => {
  assertEquals(multiply(0, 5), 0);
});

test('multiply(-2, 3) should return -6', () => {
  assertEquals(multiply(-2, 3), -6);
});

console.log('\nAll tests passed! I\'m learnding!');
