export const TicTacToe = {
  el: null,
  isGameEnd: false,
  isXTurn: true,
  matrix: [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ],
  wonCombinations: [
    [[1, 1], [1, 2], [1, 3]],
    [[2, 1], [2, 2], [2, 3]],
    [[3, 1], [3, 2], [3, 3]],
    [[1, 1], [2, 2], [3, 3]],
    [[1, 3], [2, 2], [3, 1]],
    [[1, 1], [2, 1], [3, 1]],
    [[1, 2], [2, 2], [3, 2]],
    [[1, 3], [2, 3], [3, 3]],
  ],

  init({el, onMove}) {
    this.el = el;
    this.onMove = onMove;
    this.boxes = el.querySelectorAll('.tic-tac-toe__ceil');
    return this;
  },

  initListeners() {
    this.boxes.forEach(box => {
      box.addEventListener('click', event => {
        if (this.isGameEnd || !this.isBlockEmpty(event.target)) {
          return;
        }

        this.setBlockValue(event.target);
        this.setBlockDom(event.target);

        if (this.checkForWin()) {
          this.setGameEndStatus();
          setTimeout(() => {
            alert('Победил ' + this.getCurrentTurnValue());
          });
          return;
        }

        if (!this.checkHasEmptyBlocks()) {
          this.setGameEndStatus();
          setTimeout(() => {
            alert('Конец игры');
          });
          return;
        }

        this.changeTurnValue();
        if (this.onMove) {
          this.onMove(this.isXTurn);
        }
      });
    });
  },

  checkHasEmptyBlocks() {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        if (this.matrix[row][col] === null) {
          return true;
        }
      }
    }
    return false;
  },

  startGame() {
    this.initListeners();
    this.onMove(this.isXTurn);
  },

  restartGame() {
    this.matrix = [
      [null, null, null],
      [null, null, null],
      [null, null, null],
    ];
    this.isGameEnd = false;
    this.isXTurn = true;
    
    this.boxes.forEach(box => {
      box.innerText = '';
    });
    
    if (this.onMove) {
      this.onMove(this.isXTurn);
    }
  },

  isBlockEmpty(target) {
    const [row, col] = this.getBlockPosition(target);
    return !this.matrix[row - 1][col - 1];
  },

  getBlockPosition(target) {
    const {row, col} = target.dataset;
    return [parseInt(row), parseInt(col)];
  },

  setBlockValue(target, clear) {
    const [row, col] = this.getBlockPosition(target);
    if (clear) {
      this.matrix[row - 1][col - 1] = null;
    } else {
      this.matrix[row - 1][col - 1] = this.getCurrentTurnValue();
    }
  },

  setBlockDom(target, clear) {
    if (clear) {
      target.innerText = '';
    } else {
      target.innerText = this.getCurrentTurnValue();
    }
  },

  getCurrentTurnValue() {
    return this.isXTurn ? 'X' : 'O';
  },

  changeTurnValue() {
    this.isXTurn = !this.isXTurn;
  },

  checkForWin() {
    for (let i = 0; i < this.wonCombinations.length; i++) {
      const [first, second, third] = this.wonCombinations[i];
      const val1 = this.matrix[first[0] - 1][first[1] - 1];
      const val2 = this.matrix[second[0] - 1][second[1] - 1];
      const val3 = this.matrix[third[0] - 1][third[1] - 1];
      
      if (val1 && val1 === val2 && val1 === val3) {
        return true;
      }
    }
    return false;
  },

  setGameEndStatus() {
    this.isGameEnd = true;
  }
};