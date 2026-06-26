class SudokuSolver {

  validate(puzzleString) {
    if (/[^1-9.]/.test(puzzleString)) {
      return 'Invalid characters in puzzle';
    }

    if (puzzleString.length !== 81) {
      return 'Expected puzzle to be 81 characters long';
    }

    return true;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const colIndex = Number(column) - 1;

    for (let col = 0; col < 9; col++) {
      const index = rowIndex * 9 + col;

      if (col !== colIndex && puzzleString[index] === value) {
        return false;
      }
    }

    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const colIndex = Number(column) - 1;

    for (let currentRow = 0; currentRow < 9; currentRow++) {
      const index = currentRow * 9 + colIndex;

      if (currentRow !== rowIndex && puzzleString[index] === value) {
        return false;
      }
    }

    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    const rowIndex = row.toUpperCase().charCodeAt(0) - 65;
    const colIndex = Number(column) - 1;
    const regionRowStart = Math.floor(rowIndex / 3) * 3;
    const regionColStart = Math.floor(colIndex / 3) * 3;

    for (let currentRow = regionRowStart; currentRow < regionRowStart + 3; currentRow++) {
      for (let currentCol = regionColStart; currentCol < regionColStart + 3; currentCol++) {
        const index = currentRow * 9 + currentCol;

        if ((currentRow !== rowIndex || currentCol !== colIndex) && puzzleString[index] === value) {
          return false;
        }
      }
    }

    return true;
  }

  solve(puzzleString) {
    if (this.validate(puzzleString) !== true) {
      return false;
    }

    if (!this.isBoardValid(puzzleString)) {
      return false;
    }

    const board = puzzleString.split('');
    const solved = this.solveBoard(board);

    return solved ? board.join('') : false;
  }

  isBoardValid(puzzleString) {
    for (let index = 0; index < puzzleString.length; index++) {
      const value = puzzleString[index];

      if (value === '.') {
        continue;
      }

      const row = String.fromCharCode(65 + Math.floor(index / 9));
      const column = String((index % 9) + 1);

      if (
        !this.checkRowPlacement(puzzleString, row, column, value) ||
        !this.checkColPlacement(puzzleString, row, column, value) ||
        !this.checkRegionPlacement(puzzleString, row, column, value)
      ) {
        return false;
      }
    }

    return true;
  }

  solveBoard(board) {
    const next = this.findBestEmptyCell(board);

    if (!next) {
      return true;
    }

    const { index, candidates } = next;

    for (const value of candidates) {
      board[index] = value;

      if (this.solveBoard(board)) {
        return true;
      }

      board[index] = '.';
    }

    return false;
  }

  findBestEmptyCell(board) {
    let best = null;

    for (let index = 0; index < board.length; index++) {
      if (board[index] !== '.') {
        continue;
      }

      const row = String.fromCharCode(65 + Math.floor(index / 9));
      const column = String((index % 9) + 1);
      const puzzleString = board.join('');
      const candidates = [];

      for (let value = 1; value <= 9; value++) {
        const digit = String(value);

        if (
          this.checkRowPlacement(puzzleString, row, column, digit) &&
          this.checkColPlacement(puzzleString, row, column, digit) &&
          this.checkRegionPlacement(puzzleString, row, column, digit)
        ) {
          candidates.push(digit);
        }
      }

      if (candidates.length === 0) {
        return { index, candidates };
      }

      if (!best || candidates.length < best.candidates.length) {
        best = { index, candidates };
      }
    }

    return best;
  }
}

module.exports = SudokuSolver;
