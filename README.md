
#   Snakes & Ladders Game (Node.js)

A simple **console-based Snakes & Ladders game** built in **JavaScript (Node.js)** following clean code practices, modular design, and unit testing using **Mocha** and **Chai**.

---

##  Features
- 100-cell board (start from position 0)
- Predefined **4 snakes** and **4 ladders**
- Handles:
  - **Snake bites** (move down)
  - **Ladder climbs** (move up)
  - **Overshooting beyond 100** (stay in place)
- **Winning condition**: reach exactly 100
- **Unit tests with Mocha + Chai**

---

##  Assumptions
- Only **1 player**
- Snakes & Ladders positions are fixed:
  - **Ladders:** {7→33, 37→85, 51→72, 63→95}
  - **Snakes:** {36→19, 65→35, 87→32, 97→78}
- Dice rolls **randomly between 1 and 6**

---

##  Project Structure
```
snakes-ladders/
├── src/
│   ├── board.js       # Handles snake and ladder logic
│   ├── dice.js        # Handles dice rolls
│   ├── player.js      # Player class
│   └── game.js        # Game logic
├── specs/
│   ├── board.test.js
│   ├── player.test.js
│   ├── dice.test.js
│   └── game.test.js
├── package.json
└── README.md
```

---

##  Installation & Setup
1. Clone the repo:
   ```bash
   git clone <https://github.com/SHAHIBKHANIR/snakes-ladders>
   cd snakes-ladders
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the game:
   ```bash
   node src/game.js
   ```

---

##  How to Play
- The game **starts at position 0**.
- On each turn:
  - A dice rolls (random number between 1 and 6).
  - Player moves forward.
  - If player lands on a **snake head**, they move down.
  - If player lands on a **ladder base**, they move up.
- **First to reach exactly 100 wins**.
- If dice roll causes player to go beyond 100 → **stay in place**.

---

##  Sample Output
```
Rolled: 4
Current Position: 4
Rolled: 6
Current Position: 10
Yay! Ladder at 37. Climb to 85
Current Position: 85
Oops! Snake bite at 97. Go to 78
Current Position: 78
🎉 Yay!! You won!!
```

---

##  Running Tests
Run unit tests using **Mocha + Chai**:
```bash
npm test
```

---

##  Author
**Shahib Khan**  
[LinkedIn](https://www.linkedin.com/in/shahibkhan/)
