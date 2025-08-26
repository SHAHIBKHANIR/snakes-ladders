const { expect } = require('chai');
const Board = require('../src/board');

describe('Board Tests', () => {
  it('Snake moves player down', () => {
    const board = new Board();
    expect(board.checkPosition(36)).to.equal(19);
  });

  it('Ladder moves player up', () => {
    const board = new Board();
    expect(board.checkPosition(7)).to.equal(33);
  });

  it('Position without snake or ladder remains same', () => {
    const board = new Board();
    expect(board.checkPosition(10)).to.equal(10);
  });
});
