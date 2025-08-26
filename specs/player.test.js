const { expect } = require('chai');
const Player = require('../src/player');

describe('Player Tests', () => {
  it('Player starts at position 0', () => {
    const player = new Player('Player 1');
    expect(player.position).to.equal(0);
  });

  it('Player moves correctly within board limit', () => {
    const player = new Player('Player 1');
    player.move(4);
    expect(player.position).to.equal(4);
  });

  it('Player does not move if position exceeds 100', () => {
    const player = new Player('Player 1');
    player.position = 98;
    player.move(5);
    expect(player.position).to.equal(98); // Should not move beyond 100
  });
});
