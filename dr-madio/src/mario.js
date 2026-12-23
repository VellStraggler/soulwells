const MARIO_SPRITES = {
  armUp: [0, 176, 25, 39],
  armMid: [25, 176, 25, 39]
}
const MARIO_STANCES = ["armUp", "armMid"];
const SPRITE_SCALE = 3;
const CANVAS_WIDTH = 170;

export default class Mario {
  constructor(options) {
    this.spritesheet = options.spritesheet
    this.stance = "armUp";
  }

  getSprite() {
    return MARIO_SPRITES[this.stance];
  }

  update(timestamp) {
    const frame = Math.floor(timestamp / 240) % MARIO_STANCES.length;
    this.stance = MARIO_STANCES[frame];
  }

  draw(ctx) {
    let sprite = this.getSprite();
    let width = sprite[2] * SPRITE_SCALE;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      this.spritesheet,
      sprite[0],
      sprite[1],
      sprite[2],
      sprite[3],
      (CANVAS_WIDTH - width) / 2,
      25,
      width,
      sprite[3] * SPRITE_SCALE
    );
  }
}