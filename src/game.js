const Board = require('./board');
const Dice = require('./dice');
const Player = require('./player');

class Game {
  constructor() {
    this.board = new Board();
    this.dice = new Dice();
    this.player = new Player('Player 1');
  }

  playTurn() {
    const roll = this.dice.roll();
    console.log(`Rolled: ${roll}`);
    this.player.move(roll);
    this.player.position = this.board.checkPosition(this.player.position);
    console.log(`Current Position: ${this.player.position}`);

    if (this.player.position === 100) {
      console.log('🎉 Yay!! You won!!');
      return true;
    }
    return false;
  }
}

// ✅ Export the Game class
module.exports = Game;

// ✅ This runs only if you execute `node src/game.js`
if (require.main === module) {
  const game = new Game();
  while (true) {
    if (game.playTurn()) break;
  }
}
