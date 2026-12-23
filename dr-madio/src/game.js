import InputHandler from './input';
import Board from './board';
import Pill from './pill';
import Dose from './dose';

const COLORS = ["red", "yellow", "blue"];

export default class Game {

  constructor(gameWidth, gameHeight, margin, squareWidth, squareHeight, 
      spritesheet, level, speed, options = {}) {
    this.gameWidth = gameWidth;
    this.gameHeight = gameHeight;
    this.margin = margin;
    this.squareWidth = squareWidth;
    this.squareHeight = squareHeight;
    this.spritesheet = spritesheet;
    this.level = level ? level : 0;
    this.speed = speed ? speed : 1;
    this.playerNumber = options.playerNumber || 1;
    this.playerCount = options.playerCount || 1;
    this.garbageEnabled = options.garbageEnabled || false;
    this.onGarbage = options.onGarbage || null;
    this.onFinish = options.onFinish || null;
    this.displays = options.displays || {};

    this.paused = false;
    this.finished = false;
    this.started = false;
    this.pillFalling = false;
    this.pendingGarbage = 0;
    this.score = 0;

    this.board = new Board(this);
    this.viruses = this.board.populateViruses();

    this.fallenPills = [];
    this.singleDoses = [];

    this.currentPill = this.generatePill();
    this.nextPill = this.generatePill();
  }

  start() {
    if (this.started || this.finished) return;

    this.started = true;
    this.updateDisplays();

    this.gameObjects = [
      ...this.viruses,
      ...this.fallenPills,
      ...this.singleDoses,
      this.currentPill
    ];

    this.currentHandler = new InputHandler(
      this.currentPill,
      this.playerNumber - 1,
      this.playerCount
    );
  }

  updateDisplays() {
    if (this.displays.level) this.displays.level.innerText = this.level;
    if (this.displays.viruses) this.displays.viruses.innerText = this.viruses.length;
    if (this.displays.score) this.displays.score.innerText = this.score;
    if (this.displays.garbage) this.displays.garbage.innerText = this.pendingGarbage;
  }

  onVirusClear(virusCount) {
    if (!this.garbageEnabled || !this.onGarbage) return;
    this.onGarbage(Math.max(1, Math.floor(virusCount / 4)));
  }

  receiveGarbage(amount) {
    this.pendingGarbage += amount;
    this.updateDisplays();
  }

  addPendingGarbage() {
    while (this.pendingGarbage > 0) {
      const startColumn = Math.floor(Math.random() * this.board.width);
      let placed = false;

      for (let offset = 0; offset < this.board.width; offset++) {
        const column = (startColumn + offset) % this.board.width;
        for (let row = this.board.height - 1; row >= 0; row--) {
          if (this.board.isEmpty([row, column])) {
            const garbage = new Dose({
              color: "gray",
              coordinates: [row, column],
              game: this,
              single: true,
              garbage: true
            });
            this.board.grid[row][column] = garbage;
            this.singleDoses.push(garbage);
            this.gameObjects.push(garbage);
            placed = true;
            break;
          }
        }
        if (placed) break;
      }

      this.pendingGarbage -= 1;
      if (!placed) {
        this.finish("lost");
        break;
      }
    }

    this.updateDisplays();
  }

  finish(result) {
    if (this.finished) return;
    this.finished = true;
    this.paused = true;
    if (this.currentHandler) this.currentHandler.removeListener();
    if (this.onFinish) this.onFinish(this, result);
  }

  generatePill() {
    let c0 = COLORS[Math.floor(Math.random() * 3)];
    let c1 = COLORS[Math.floor(Math.random() * 3)];

    let newPill = new Pill({
      colors: [c0, c1],
      game: this
    });

    return newPill;
  }

  loadNextPill() {
    const that = this;

    window.setTimeout(function(){
      that.currentPill = that.nextPill;
      that.gameObjects.push(that.currentPill);
      that.currentHandler = new InputHandler(
        that.currentPill,
        that.playerNumber - 1,
        that.playerCount
      );

      that.nextPill = that.generatePill();
      that.pillFalling = false;  // only for passive falling i.e. gravity (not using this currently)
    }, 100);
  }

  // game utility fxx

  // pause() {
  //   if (!this.pillFalling) {
  //     this.paused = !this.paused;
  //   }
  // }

  update(timestamp) {
    if (this.finished || this.paused) return;
    this.updateDisplays();
    this.gameObjects.forEach(object => object.update(timestamp));
    if (this.currentHandler && !this.currentPill.stationary) {
      this.currentHandler.updateKeyboard(timestamp);
      this.currentHandler.updateGamepad(timestamp);
    }
  }

  draw(ctx) {
    this.gameObjects.forEach(object => object.draw(ctx));
  }
}