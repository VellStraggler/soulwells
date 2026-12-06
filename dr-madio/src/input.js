export const getConnectedGamepads = () => {
  if (!navigator.getGamepads) return [];

  return Array.from(navigator.getGamepads())
    .filter(gamepad => gamepad && gamepad.connected)
    .sort((first, second) => first.index - second.index);
};

export default class InputHandler {
  constructor(pill, playerIndex, playerCount) {
    this.pill = pill;
    this.playerIndex = playerIndex;
    this.playerCount = playerCount;
    this.heldKeys = {};
    this.pendingKeyboardAction = {};
    this.previousKeyboardAction = {};
    this.lastKeyboardAction = {};
    this.lastGamepadAction = {};
    this.previousGamepadAction = {};
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.clearKeyboardState = this.clearKeyboardState.bind(this);

    document.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("blur", this.clearKeyboardState);
  }

  getKeyboardActions() {
    const controls = [
      {
        left: ["KeyJ"],
        right: ["KeyL"],
        down: ["KeyK"],
        flipLeft: ["KeyU"],
        flipRight: ["KeyI"]
      },
      {
        left: ["KeyA"],
        right: ["KeyD"],
        down: ["KeyS"],
        flipLeft: ["KeyW", "KeyQ"],
        flipRight: ["KeyE"]
      },
      {
        left: ["ArrowLeft"],
        right: ["ArrowRight"],
        down: ["ArrowDown"],
        flipLeft: ["ShiftRight"],
        flipRight: ["ArrowUp"]
      },
      {
        left: ["Numpad4"],
        right: ["Numpad6"],
        down: ["Numpad5"],
        flipLeft: ["Numpad7"],
        flipRight: ["Numpad9"]
      }
    ];

    if (this.playerIndex === 0 && this.playerCount === 1) {
      controls[0].left.push("ArrowLeft");
      controls[0].right.push("ArrowRight");
      controls[0].down.push("ArrowDown");
      controls[0].flipRight.push("ArrowUp");
    }

    return controls[this.playerIndex];
  }

  handleKeyDown(event) {
    const controls = this.getKeyboardActions();
    const action = Object.keys(controls)
      .find(key => controls[key].includes(event.code));
    if (!action) return;

    event.preventDefault();
    if (!this.heldKeys[event.code]) {
      this.heldKeys[event.code] = true;
      this.pendingKeyboardAction[action] = true;
    }
  }

  handleKeyUp(event) {
    const controls = this.getKeyboardActions();
    const isControlledKey = Object.keys(controls)
      .some(action => controls[action].includes(event.code));
    if (!isControlledKey) return;

    event.preventDefault();
    this.heldKeys[event.code] = false;
  }

  clearKeyboardState() {
    this.heldKeys = {};
    this.pendingKeyboardAction = {};
    this.previousKeyboardAction = {};
  }

  updateKeyboard(timestamp) {
    const controls = this.getKeyboardActions();

    Object.keys(controls).forEach(action => {
      const pressed = controls[action].some(code => this.heldKeys[code]);
      const wasPressed = this.previousKeyboardAction[action];
      const repeatable = action === "left" || action === "right" || action === "down";
      const lastAction = this.lastKeyboardAction[action] || 0;
      const shouldPerform = this.pendingKeyboardAction[action] ||
        (pressed && !wasPressed) ||
        (pressed && repeatable && timestamp - lastAction >= 130);

      if (shouldPerform) {
        this.performAction(action);
        this.lastKeyboardAction[action] = timestamp;
      }
      this.pendingKeyboardAction[action] = false;
      this.previousKeyboardAction[action] = pressed;
    });
  }

  performAction(action) {
    if (action === "left") this.pill.moveLeft();
    if (action === "right") this.pill.moveRight();
    if (action === "down") this.pill.speedDrop();
    if (action === "flipLeft") this.pill.flipLeft();
    if (action === "flipRight") this.pill.flipRight();
  }

  updateGamepad(timestamp) {
    const gamepad = getConnectedGamepads()[this.playerIndex];
    if (!gamepad) return;

    const buttonPressed = index => Boolean(gamepad.buttons[index] && gamepad.buttons[index].pressed);
    const axisX = gamepad.axes[0] || 0;
    const axisY = gamepad.axes[1] || 0;
    const actions = {
      left: axisX < -0.5 || buttonPressed(14),
      right: axisX > 0.5 || buttonPressed(15),
      down: axisY > 0.5 || buttonPressed(13),
      flipLeft: buttonPressed(1),
      flipRight: buttonPressed(0)
    };

    Object.keys(actions).forEach(action => {
      const pressed = actions[action];
      const wasPressed = this.previousGamepadAction[action];
      const repeatable = action === "left" || action === "right" || action === "down";
      const lastAction = this.lastGamepadAction[action] || 0;
      const shouldPerform = pressed && (repeatable
        ? !wasPressed || timestamp - lastAction >= 130
        : !wasPressed);

      if (shouldPerform) {
        this.performAction(action);
        this.lastGamepadAction[action] = timestamp;
      }
      this.previousGamepadAction[action] = pressed;
    });
  }

  removeListener() {
    document.removeEventListener("keydown", this.handleKeyDown);
    document.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("blur", this.clearKeyboardState);
    this.clearKeyboardState();
    this.previousGamepadAction = {};
  }
}
