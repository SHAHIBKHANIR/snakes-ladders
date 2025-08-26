const { expect } = require('chai');
const Dice = require('../src/dice');

describe('Dice Tests', () => {
  it('Dice roll returns value between 1 and 6', () => {
    const dice = new Dice();
    const roll = dice.roll();
    expect(roll).to.be.at.least(1);
    expect(roll).to.be.at.most(6);
  });
});
