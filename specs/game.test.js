const { expect } = require('chai');
const Game = require('../src/game');

describe('Game Tests', () => {
  it('Game initializes with Player at position 0', () => {
    const game = new Game();
    expect(game.player.position).to.equal(0);
  });

  it('Game updates position after a turn', () => {
    const game = new Game();
    game.playTurn(); // Roll dice and move
    expect(game.player.position).to.be.at.least(1);
  });

  it('Game returns true when player wins', () => {
    const game = new Game();
    game.player.position = 99;
    game.dice.roll = () => 1; // Force dice to roll 1
    expect(game.playTurn()).to.equal(true);
  });
});
