class Board {
  constructor() {
    this.snakes = {36: 19, 65: 35, 87: 32, 97: 78};
    this.ladders = {7: 33, 37: 85, 51: 72, 63: 95};
  }

  checkPosition(position) {
    if (this.snakes[position]) {
      console.log(`Oops! Snake bite at ${position}. Go to ${this.snakes[position]}`);
      return this.snakes[position];
    }
    if (this.ladders[position]) {
      console.log(`Yay! Ladder at ${position}. Climb to ${this.ladders[position]}`);
      return this.ladders[position];
    }
    return position;
  }
}

module.exports = Board;
