class Player {
  constructor(name) {
    this.name = name;
    this.position = 0;
  }

  move(steps) {
    const newPosition = this.position + steps;
    if (newPosition <= 100) {
      this.position = newPosition;
    } else {
      console.log(`Can't move, need exact roll to finish.`);
    }
  }
}

module.exports = Player;
