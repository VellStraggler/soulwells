import Game from './game';
import Mario from './mario';
import { getConnectedGamepads } from './input';
import Soundboard from './soundboard';

const GAME_WIDTH = 250;
const GAME_HEIGHT = 492;
const MARGIN = 3;
const SQR_WIDTH = 25 - MARGIN;
const SQR_HEIGHT = 22 - MARGIN;
const BOTTLE = [153, 290, 78, 174];

const configureCanvasResolution = (canvas, context, logicalWidth, logicalHeight) => {
  const bounds = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;
  const displayScale = Math.max(
    1,
    bounds.width / logicalWidth,
    bounds.height / logicalHeight
  );
  const scale = Math.min(4, Math.max(pixelRatio, displayScale * pixelRatio));
  canvas.width = Math.ceil(logicalWidth * scale);
  canvas.height = Math.ceil(logicalHeight * scale);
  context.setTransform(
    canvas.width / logicalWidth,
    0,
    0,
    canvas.height / logicalHeight,
    0,
    0
  );
  context.imageSmoothingEnabled = false;
};

const printName = function(input) {
  const name = "KEVIN MOCH";
  const timing = 100;
  setTimeout(function() {
    for (let i = 1; i <= name.length; i++) {
      (function(index) {
        setTimeout(function() {
          input.innerText = name.slice(0, index);
        }, timing * index);
      })(i);
    }
  }, 1000);
};

const getLevel = function(num) {
  switch (num) {
    case 1: return "Slow";
    case 2: return "Medium";
    case 3: return "Fast";
    case 4: return "Faster";
    case 5: return "Fastest";
    default: return "Slow";
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const createdBy = document.getElementById('created-by');
  const myName = document.getElementById('kevin-moch');

  window.setTimeout(() => {
    createdBy.style.opacity = 1;
    printName(myName);
  }, 100);

  const boardsContainer = document.getElementById("game-boards");
  const mainMenu = document.getElementById("main-menu");
  const gameScreen = document.getElementById("game-screen");
  const startButton = document.getElementById("start-button");
  const continueButton = document.getElementById("continue-button");
  const pauseMenuButton = document.getElementById("pause-menu-button");
  const pauseMenu = document.getElementById("pause-menu");
  const resumeButton = document.getElementById("resume-button");
  const returnToMenuButton = document.getElementById("return-to-menu-button");
  const endgamePopup = document.getElementById("endgame-popup");
  const endgameMessage = document.getElementById("endgame-message");
  const openMenuButton = document.getElementById("open-menu-button");
  const mainMenuStatus = document.getElementById("main-menu-status");
  const matchStatus = document.getElementById("match-status");
  const playersSelect = document.getElementById("player-count");
  const garbageToggle = document.getElementById("garbage-enabled");
  const fullscreenButtons = [
    document.getElementById("fullscreen-button"),
    document.getElementById("game-fullscreen-button")
  ];
  const miscellaneous = document.getElementById("miscellaneous");
  const spritesheet = document.getElementById("spritesheet");
  const soundboard = new Soundboard();
  let games = [];
  let matchId = 0;
  let matchEnded = true;
  let resizeGameCanvases = () => {};

  let countdownValue = null;
  let countdownStartedAt = 0;
  const COUNTDOWN_DURATION = 3000;

  window.addEventListener("resize", () => resizeGameCanvases());

  const controlLayouts = [
    {
      label: "Player 1 keyboard controls",
      keys: [
        { key: "U", action: "Rotate left", row: 1, column: 2 },
        { key: "I", action: "Rotate right", row: 1, column: 3 },
        { key: "J", action: "Move left", row: 2, column: 1 },
        { key: "K", action: "Drop", row: 2, column: 2 },
        { key: "L", action: "Move right", row: 2, column: 3 }
      ]
    },
    {
      label: "Player 2 WASD controls",
      keys: [
        { key: "Q", action: "Rotate left", row: 1, column: 1 },
        { key: "W", action: "Rotate", row: 1, column: 2 },
        { key: "E", action: "Rotate right", row: 1, column: 3 },
        { key: "A", action: "Move left", row: 2, column: 1 },
        { key: "S", action: "Drop", row: 2, column: 2 },
        { key: "D", action: "Move right", row: 2, column: 3 }
      ]
    },
    {
      label: "Player 3 keyboard controls",
      keys: [
        { key: "RS", action: "Rotate back", row: 1, column: 1 },
        { key: "↑", action: "Rotate", row: 1, column: 2 },
        { key: "←", action: "Move left", row: 2, column: 1 },
        { key: "↓", action: "Drop", row: 2, column: 2 },
        { key: "→", action: "Move right", row: 2, column: 3 }
      ]
    },
    {
      label: "Player 4 numpad controls",
      keys: [
        { key: "7", action: "Rotate left", row: 1, column: 1 },
        { key: "9", action: "Rotate right", row: 1, column: 3 },
        { key: "4", action: "Move left", row: 2, column: 1 },
        { key: "5", action: "Drop", row: 2, column: 2 },
        { key: "6", action: "Move right", row: 2, column: 3 }
      ]
    }
  ];

  const createPlayerSettings = playerIndex => {
    const playerNumber = playerIndex + 1;
    const slot = document.createElement("section");
    slot.className = "player-setting";
    slot.setAttribute("aria-labelledby", `player-${playerNumber}-title`);

    const title = document.createElement("h3");
    title.id = `player-${playerNumber}-title`;
    title.innerText = `PLAYER ${playerNumber}`;
    slot.appendChild(title);

    const controllerStatus = document.createElement("p");
    controllerStatus.className = "controller-status";
    controllerStatus.setAttribute("role", "status");
    controllerStatus.innerText = "No controller connected";
    slot.appendChild(controllerStatus);

    const levelLabel = document.createElement("label");
    levelLabel.htmlFor = `player-${playerNumber}-level`;
    levelLabel.innerText = "STARTING LEVEL";
    slot.appendChild(levelLabel);

    const levelInput = document.createElement("input");
    levelInput.id = `player-${playerNumber}-level`;
    levelInput.type = "range";
    levelInput.min = "0";
    levelInput.max = "20";
    levelInput.value = "0";
    const levelOutput = document.createElement("output");
    levelOutput.htmlFor = levelInput.id;
    levelOutput.innerText = levelInput.value;
    levelInput.addEventListener("input", () => {
      levelOutput.innerText = levelInput.value;
    });
    slot.appendChild(levelInput);
    slot.appendChild(levelOutput);

    const speedLabel = document.createElement("label");
    speedLabel.htmlFor = `player-${playerNumber}-speed`;
    speedLabel.innerText = "SPEED";
    slot.appendChild(speedLabel);

    const speedInput = document.createElement("input");
    speedInput.id = `player-${playerNumber}-speed`;
    speedInput.type = "range";
    speedInput.min = "1";
    speedInput.max = "5";
    speedInput.value = "1";
    const speedOutput = document.createElement("output");
    speedOutput.htmlFor = speedInput.id;
    speedOutput.innerText = getLevel(parseInt(speedInput.value, 10));
    speedInput.addEventListener("input", () => {
      speedOutput.innerText = getLevel(parseInt(speedInput.value, 10));
    });
    slot.appendChild(speedInput);
    slot.appendChild(speedOutput);

    document.getElementById("player-settings").appendChild(slot);
    return { levelInput, speedInput, controllerStatus };
  };

  const playerSettings = Array.from({ length: 4 }, (_, index) => createPlayerSettings(index));

  const createPlayerControls = playerNumber => {
    const layout = controlLayouts[playerNumber - 1];
    const controls = document.createElement("div");
    controls.className = "player-controls";
    controls.setAttribute("role", "img");
    controls.setAttribute("aria-label", layout.label);

    const keyboardPad = document.createElement("div");
    keyboardPad.className = "keyboard-control-pad";
    keyboardPad.setAttribute("aria-hidden", "true");
    layout.keys.forEach(({ key, action, row, column }) => {
      const keyCap = document.createElement("span");
      const rotationKey = action.toLowerCase().includes("rotate");
      keyCap.className = rotationKey
        ? "control-key control-key-rotation"
        : "control-key control-key-movement";
      keyCap.innerText = key;
      keyCap.title = action;
      keyCap.style.gridRow = row;
      keyCap.style.gridColumn = column;
      keyboardPad.appendChild(keyCap);
    });

    const gamepadIcon = document.createElement("span");
    gamepadIcon.className = "gamepad-control-icon";
    gamepadIcon.setAttribute("aria-hidden", "true");
    gamepadIcon.hidden = true;
    gamepadIcon.innerText = "🎮";

    controls.appendChild(keyboardPad);
    controls.appendChild(gamepadIcon);
    return controls;
  };

  const updatePlayerControls = () => {
    const gamepads = getConnectedGamepads();
    playerSettings.forEach(({ controllerStatus }, index) => {
      const connected = Boolean(gamepads[index]);
      controllerStatus.innerText = connected
        ? "Controller connected"
        : "No controller connected";
      controllerStatus.classList.toggle("connected", connected);
    });

    boardsContainer.querySelectorAll(".player-controls").forEach((controls, index) => {
      const connected = Boolean(gamepads[index]);
      controls.querySelector(".keyboard-control-pad").hidden = connected;
      controls.querySelector(".gamepad-control-icon").hidden = !connected;
      controls.setAttribute(
        "aria-label",
        connected ? `Player ${index + 1} controller controls` : controlLayouts[index].label
      );
    });
  };

  window.addEventListener("gamepadconnected", updatePlayerControls);
  window.addEventListener("gamepaddisconnected", updatePlayerControls);
  window.addEventListener("focus", updatePlayerControls);
  document.addEventListener("visibilitychange", updatePlayerControls);

  const startMatch = () => {
    const thisMatch = ++matchId;
    const playerCount = parseInt(playersSelect.value, 10);
    const garbageEnabled = garbageToggle.checked;
    const contexts = [];
    games.forEach(game => {
      if (!game.finished) game.finish("cancelled");
    });
    games = [];
    matchEnded = false;
    matchStatus.innerText = "";
    mainMenuStatus.innerText = "";
    mainMenu.hidden = true;
    gameScreen.hidden = false;
    pauseMenu.hidden = true;
    endgamePopup.hidden = true;
    boardsContainer.innerHTML = "";

    for (let index = 0; index < playerCount; index++) {
      const playerNumber = index + 1;
      const level = parseInt(playerSettings[index].levelInput.value, 10);
      const card = document.createElement("article");
      card.className = "player-board";

      const boardHeader = document.createElement("div");
      boardHeader.className = "player-board-header";
      boardHeader.appendChild(createPlayerControls(playerNumber));

      const heading = document.createElement("h2");
      heading.innerText = `PLAYER ${playerNumber}`;
      boardHeader.appendChild(heading);
      card.appendChild(boardHeader);

      const screenRow = document.createElement("div");
      screenRow.className = "player-screen-row";

      const marioFrame = document.createElement("div");
      marioFrame.className = "player-mario-frame";
      marioFrame.setAttribute("aria-hidden", "true");
      const marioCanvas = document.createElement("canvas");
      marioCanvas.className = "player-mario-canvas";
      marioCanvas.width = 170;
      marioCanvas.height = 150;
      marioFrame.appendChild(marioCanvas);
      screenRow.appendChild(marioFrame);

      const gameWrap = document.createElement("div");
      gameWrap.className = "player-game-wrap";

      const canvas = document.createElement("canvas");
      canvas.className = "player-screen";
      canvas.width = GAME_WIDTH;
      canvas.height = GAME_HEIGHT;
      canvas.setAttribute("aria-label", `Player ${playerNumber} game board`);

      gameWrap.appendChild(canvas);

      // Next pill overlay.
      const preview2 = document.createElement("canvas");
      preview2.className = "next-pill next-pill-overlay";
      preview2.width = 80;
      preview2.height = 30;
      preview2.setAttribute("aria-label", "Next pill preview");

      gameWrap.appendChild(preview2);

      screenRow.appendChild(gameWrap);
      card.appendChild(screenRow);

      const stats = document.createElement("div");
      stats.className = "player-stats";
      stats.innerHTML = `
        <div>LEVEL <span data-stat="level">${level}</span></div>
        <div>VIRUSES <span data-stat="viruses">0</span></div>
        <div>SCORE <span data-stat="score">0</span></div>
        <div>GARBAGE <span data-stat="garbage">0</span></div>
      `;
      card.appendChild(stats);

      const canvasContext = canvas.getContext("2d");
      const marioContext = marioCanvas.getContext("2d");
      const previewContext = preview2.getContext("2d");
      contexts.push({
        canvas,
        canvasContext,
        marioCanvas,
        mario: new Mario({ spritesheet: miscellaneous }),
        marioContext,
        preview,
        previewContext,
        card: card,
        displays: {
          level: stats.querySelector('[data-stat="level"]'),
          viruses: stats.querySelector('[data-stat="viruses"]'),
          score: stats.querySelector('[data-stat="score"]'),
          garbage: stats.querySelector('[data-stat="garbage"]')
        }
      });
    }

    resizeGameCanvases = () => {
      contexts.forEach(context => {
        configureCanvasResolution(context.canvas, context.canvasContext, GAME_WIDTH, GAME_HEIGHT);
        configureCanvasResolution(context.marioCanvas, context.marioContext, 170, 150);
        configureCanvasResolution(context.preview, context.previewContext, 80, 30);
      });
    };
    resizeGameCanvases();
    updatePlayerControls();

    const onFinish = (game, result) => {
      if (thisMatch !== matchId || matchEnded) return;
      const card = contexts[game.playerNumber - 1].card;
      card.classList.add(result === "lost" ? "player-lost" : "player-won");
      if (result === "won") {
        endMatch(playerCount === 1 ? "You cleared the bottle!" : `Player ${game.playerNumber} wins!`);
        return;
      }

      if (playerCount === 1) {
        endMatch("Game over. Try again!");
        return;
      }

      const activeGames = games.filter(player => !player.finished);
      if (activeGames.length === 1) {
        endMatch(`Player ${activeGames[0].playerNumber} wins!`);
      } else if (activeGames.length === 0) {
        endMatch("All players are out!");
      }
    };

    for (let index = 0; index < playerCount; index++) {
      const playerNumber = index + 1;
      const { levelInput, speedInput } = playerSettings[index];
      const game = new Game(
        GAME_WIDTH,
        GAME_HEIGHT,
        MARGIN,
        SQR_WIDTH,
        SQR_HEIGHT,
        spritesheet,
        parseInt(levelInput.value, 10),
        parseInt(speedInput.value, 10),
        {
          playerNumber: playerNumber,
          playerCount: playerCount,
          garbageEnabled: garbageEnabled,
          displays: contexts[index].displays,
          onFinish: onFinish,
          onGarbage: amount => {
            if (thisMatch !== matchId || matchEnded) return;
            for (let offset = 1; offset < games.length; offset++) {
              const target = games[(game.playerNumber - 1 + offset) % games.length];
              if (!target.finished) {
                target.receiveGarbage(amount);
                break;
              }
            }
          }
        }
      );
      games.push(game);
    }

    // games.forEach(game => game.start());

    countdownValue = 3;
    countdownStartedAt = performance.now();

    const gameLoop = timestamp => {
      if (thisMatch !== matchId) return;
      updatePlayerControls();

      // Calculate shared countdown
      const elapsed = timestamp - countdownStartedAt;
      countdownValue = Math.max(0, 3 - Math.floor(elapsed / 1000));

      const countdownFinished = elapsed >= COUNTDOWN_DURATION;
      if (countdownFinished && countdownValue !== null) {
        countdownValue = null;
        games.forEach(game => {
          if (!game.started) game.start();
        });
      }

      games.forEach((game, index) => {
        const context = contexts[index];
        const ctx = context.canvasContext;
        ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
        ctx.drawImage(
          miscellaneous,
          BOTTLE[0], BOTTLE[1], BOTTLE[2], BOTTLE[3],
          0, 0, GAME_WIDTH, GAME_HEIGHT
        );

        if (countdownFinished) {
          game.update(timestamp);
        }

        game.draw(ctx);

        if (game.nextPill) {
          game.nextPill.drawNextPill(ctx);
        }

        // Draw landing shadow here once game.js exposes it

        // Draw countdown above the game.
        if (!countdownFinished) {
          ctx.save();

          ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
          ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 64px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";

          ctx.fillText(
            countdownValue.toString(),
            GAME_WIDTH / 2,
            GAME_HEIGHT / 2
          );

          ctx.restore();
        }

        context.mario.update(timestamp);
        context.mario.draw(context.marioContext);
        context.previewContext.clearRect(0, 0, 80, 30);
        if (game.nextPill) game.nextPill.drawNextPill(context.previewContext);
      });
      if (!matchEnded) {
        requestAnimationFrame(gameLoop);
      }
    };

    requestAnimationFrame(gameLoop);
  };

  const endMatch = message => {
    matchEnded = true;
    matchStatus.innerText = message;
    continueButton.hidden = true;
    endgameMessage.innerText = message;
    games.forEach(game => {
      if (!game.finished) game.finish("cancelled");
    });
    pauseMenu.hidden = true;
    endgamePopup.hidden = false;
  };

  let menuStatusFrame = null;
  const updateMenuControllerStatuses = () => {
    if (mainMenu.hidden) {
      menuStatusFrame = null;
      return;
    }
    updatePlayerControls();
    menuStatusFrame = window.requestAnimationFrame(updateMenuControllerStatuses);
  };

  const showMainMenu = message => {
    mainMenu.hidden = false;
    gameScreen.hidden = true;
    pauseMenu.hidden = true;
    endgamePopup.hidden = true;
    continueButton.hidden = matchEnded || games.length === 0;
    mainMenuStatus.innerText = message;
    if (menuStatusFrame === null) {
      menuStatusFrame = window.requestAnimationFrame(updateMenuControllerStatuses);
    }
  };

  const startNewGame = () => {
    if (!miscellaneous.complete || !spritesheet.complete) {
      mainMenuStatus.innerText = "Game artwork is still loading.";
      return;
    }
    startMatch();
  };

  const continueMatch = () => {
    if (games.length === 0 || matchEnded) return;
    games.forEach(game => {
      game.paused = false;
    });
    matchStatus.innerText = "";
    mainMenu.hidden = true;
    gameScreen.hidden = false;
    resizeGameCanvases();
    pauseMenu.hidden = true;
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        if (!document.exitFullscreen) {
          throw new Error("Fullscreen exit is not supported by this browser.");
        }
        await document.exitFullscreen();
      } else {
        if (!document.documentElement.requestFullscreen) {
          throw new Error("Fullscreen is not supported by this browser.");
        }
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      mainMenuStatus.innerText = `Could not change fullscreen: ${detail}`;
      matchStatus.innerText = `Could not change fullscreen: ${detail}`;
    }
  };

  const updateFullscreenButtons = () => {
    const isFullscreen = Boolean(document.fullscreenElement);
    fullscreenButtons.forEach(button => {
      button.innerText = isFullscreen ? "EXIT FULL SCREEN" : "FULL SCREEN";
      button.setAttribute("aria-pressed", String(isFullscreen));
    });
  };

  startButton.addEventListener("click", startNewGame);
  continueButton.addEventListener("click", continueMatch);
  resumeButton.addEventListener("click", continueMatch);
  returnToMenuButton.addEventListener("click", () => {
    games.forEach(game => {
      if (!game.finished) game.paused = true;
    });
    showMainMenu("Game paused. Continue it or start a new game.");
  });
  openMenuButton.addEventListener("click", () => {
    showMainMenu("Set up your players and start a new game.");
  });
  pauseMenuButton.addEventListener("click", () => {
    games.forEach(game => {
      game.paused = true;
    });
    matchStatus.innerText = "PAUSED";
    pauseMenu.hidden = false;
  });
  fullscreenButtons.forEach(button => {
    button.addEventListener("click", toggleFullscreen);
  });
  document.addEventListener("fullscreenchange", () => {
    updateFullscreenButtons();
    resizeGameCanvases();
  });
  updateFullscreenButtons();
  updatePlayerControls();
  menuStatusFrame = window.requestAnimationFrame(updateMenuControllerStatuses);

  if (miscellaneous.complete && spritesheet.complete) {
    mainMenuStatus.innerText = "Choose players and settings, then start a game.";
  } else {
    const assetsLoaded = () => {
      if (miscellaneous.complete && spritesheet.complete) {
        mainMenuStatus.innerText = "Choose players and settings, then start a game.";
      }
    };
    miscellaneous.addEventListener("load", assetsLoaded);
    spritesheet.addEventListener("load", assetsLoaded);
  }
});
