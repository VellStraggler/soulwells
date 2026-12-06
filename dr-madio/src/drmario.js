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

  const levelSlide = document.getElementById("level-slide");
  const levelOutput = document.getElementById("curr-level");
  levelOutput.innerHTML = levelSlide.value;
  levelSlide.oninput = function() {
    levelOutput.innerHTML = this.value;
  };

  const speedSlide = document.getElementById("speed-slide");
  const speedOutput = document.getElementById("curr-speed");
  speedOutput.innerHTML = getLevel(parseInt(speedSlide.value, 10));
  speedSlide.oninput = function() {
    speedOutput.innerHTML = getLevel(parseInt(this.value, 10));
  };

  const boardsContainer = document.getElementById("game-boards");
  const startButton = document.getElementById("start-button");
  const resetButton = document.getElementById("reset-button");
  const pauseMenuButton = document.getElementById("pause-menu-button");
  const pauseMenu = document.getElementById("pause-menu");
  const endgamePopup = document.getElementById("endgame-popup");
  const endgameMessage = document.getElementById("endgame-message");
  const openMenuButton = document.getElementById("open-menu-button");
  const matchStatus = document.getElementById("match-status");
  const playersSelect = document.getElementById("player-count");
  const garbageToggle = document.getElementById("garbage-enabled");
  const miscellaneous = document.getElementById("miscellaneous");
  const spritesheet = document.getElementById("spritesheet");
  const soundboard = new Soundboard();
  let games = [];
  let matchId = 0;
  let matchEnded = true;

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

  const startMatch = () => {
    const thisMatch = ++matchId;
    const playerCount = parseInt(playersSelect.value, 10);
    const garbageEnabled = garbageToggle.checked;
    const level = parseInt(levelSlide.value, 10);
    const speed = parseInt(speedSlide.value, 10);
    const contexts = [];
    games.forEach(game => {
      if (!game.finished) game.finish("cancelled");
    });
    games = [];
    matchEnded = false;
    matchStatus.innerText = "";
    pauseMenu.hidden = true;
    endgamePopup.hidden = true;
    boardsContainer.innerHTML = "";

    for (let index = 0; index < playerCount; index++) {
      const playerNumber = index + 1;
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

      const canvas = document.createElement("canvas");
      canvas.className = "player-screen";
      canvas.width = GAME_WIDTH;
      canvas.height = GAME_HEIGHT;
      canvas.setAttribute("aria-label", `Player ${playerNumber} game board`);
      screenRow.appendChild(canvas);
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

      const previewLabel = document.createElement("div");
      previewLabel.className = "next-label";
      previewLabel.innerText = "NEXT";
      const preview = document.createElement("canvas");
      preview.className = "next-pill";
      preview.width = 80;
      preview.height = 30;
      previewLabel.appendChild(preview);
      card.appendChild(previewLabel);
      boardsContainer.appendChild(card);

      contexts.push({
        canvasContext: canvas.getContext("2d"),
        mario: new Mario({ spritesheet: miscellaneous }),
        marioContext: marioCanvas.getContext("2d"),
        previewContext: preview.getContext("2d"),
        card: card,
        displays: {
          level: stats.querySelector('[data-stat="level"]'),
          viruses: stats.querySelector('[data-stat="viruses"]'),
          score: stats.querySelector('[data-stat="score"]'),
          garbage: stats.querySelector('[data-stat="garbage"]')
        }
      });
    }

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
      const game = new Game(
        GAME_WIDTH,
        GAME_HEIGHT,
        MARGIN,
        SQR_WIDTH,
        SQR_HEIGHT,
        spritesheet,
        level,
        speed,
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

    games.forEach(game => game.start());

    const gameLoop = timestamp => {
      if (thisMatch !== matchId) return;
      updatePlayerControls();
      games.forEach((game, index) => {
        const context = contexts[index];
        const ctx = context.canvasContext;
        ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
        ctx.drawImage(
          miscellaneous,
          BOTTLE[0], BOTTLE[1], BOTTLE[2], BOTTLE[3],
          0, 0, GAME_WIDTH, GAME_HEIGHT
        );
        game.update(timestamp);
        game.draw(ctx);
        context.mario.update(timestamp);
        context.mario.draw(context.marioContext);
        context.previewContext.clearRect(0, 0, 80, 30);
        if (game.nextPill) game.nextPill.drawNextPill(context.previewContext);
      });
      if (!matchEnded) requestAnimationFrame(gameLoop);
    };

    requestAnimationFrame(gameLoop);
  };

  const endMatch = message => {
    matchEnded = true;
    matchStatus.innerText = message;
    endgameMessage.innerText = message;
    games.forEach(game => {
      if (!game.finished) game.finish("cancelled");
    });
    pauseMenu.hidden = true;
    endgamePopup.hidden = false;
  };

  const startOrResume = () => {
    if (!miscellaneous.complete || !spritesheet.complete) {
      matchStatus.innerText = "Game artwork is still loading.";
      return;
    }
    if (matchEnded || games.length === 0) {
      startMatch();
      return;
    }

    games.forEach(game => {
      game.paused = false;
    });
    matchStatus.innerText = "";
    pauseMenu.hidden = true;
  };

  const resetMatch = () => {
    if (!miscellaneous.complete || !spritesheet.complete) {
      matchStatus.innerText = "Game artwork is still loading.";
      return;
    }
    startMatch();
  };

  startButton.addEventListener("click", startOrResume);
  resetButton.addEventListener("click", resetMatch);
  openMenuButton.addEventListener("click", () => {
    endgamePopup.hidden = true;
    pauseMenu.hidden = false;
  });
  pauseMenuButton.addEventListener("click", () => {
    games.forEach(game => {
      game.paused = true;
    });
    matchStatus.innerText = "PAUSED";
    pauseMenu.hidden = false;
  });

  if (miscellaneous.complete && spritesheet.complete) {
    matchStatus.innerText = "Choose settings, then resume to play.";
  } else {
    const assetsLoaded = () => {
      if (miscellaneous.complete && spritesheet.complete) {
        matchStatus.innerText = "Choose settings, then resume to play.";
      }
    };
    miscellaneous.addEventListener("load", assetsLoaded);
    spritesheet.addEventListener("load", assetsLoaded);
  }
});
