const chai = require('chai');
const assert = chai.assert;

const Solver = require('../controllers/sudoku-solver.js');
let solver;

suite('Unit Tests', () => {
  const validPuzzle = '1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.';
  const expectedSolution = '135762984946381257728459613694517832812936745357824196473298561581673429269145378';
  const simplePuzzle = `1${'.'.repeat(80)}`;

  suiteSetup(() => {
    solver = new Solver();
  });

  test('Logic handles a valid puzzle string of 81 characters', () => {
    assert.strictEqual(solver.validate(validPuzzle), true);
  });

  test('Logic handles a puzzle string with invalid characters', () => {
    assert.equal(solver.validate(`${'.'.repeat(80)}x`), 'Invalid characters in puzzle');
  });

  test('Logic handles a puzzle string that is not 81 characters in length', () => {
    assert.equal(solver.validate(validPuzzle.slice(1)), 'Expected puzzle to be 81 characters long');
  });

  test('Logic handles a valid row placement', () => {
    assert.strictEqual(solver.checkRowPlacement(validPuzzle, 'A', '2', '3'), true);
  });

  test('Logic handles an invalid row placement', () => {
    assert.strictEqual(solver.checkRowPlacement(validPuzzle, 'A', '2', '1'), false);
  });

  test('Logic handles a valid column placement', () => {
    assert.strictEqual(solver.checkColPlacement(simplePuzzle, 'B', '1', '2'), true);
  });

  test('Logic handles an invalid column placement', () => {
    assert.strictEqual(solver.checkColPlacement(simplePuzzle, 'B', '1', '1'), false);
  });

  test('Logic handles a valid region placement', () => {
    assert.strictEqual(solver.checkRegionPlacement(simplePuzzle, 'B', '2', '2'), true);
  });

  test('Logic handles an invalid region placement', () => {
    assert.strictEqual(solver.checkRegionPlacement(simplePuzzle, 'B', '2', '1'), false);
  });

  test('Valid puzzle strings pass the solver', () => {
    assert.isString(solver.solve(validPuzzle));
  });

  test('Invalid puzzle strings fail the solver', () => {
    assert.strictEqual(solver.solve(`11${'.'.repeat(79)}`), false);
  });

  test('Solver returns the expected solution for an incomplete puzzle', () => {
    assert.equal(solver.solve(validPuzzle), expectedSolution);
  });

});
