/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./src/drmario.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./src/board.js":
/*!**********************!*\
  !*** ./src/board.js ***!
  \**********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Board; });
/* harmony import */ var _virus__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./virus */ "./src/virus.js");
/* harmony import */ var _dose__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dose */ "./src/dose.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }


var COLORS = ["red", "yellow", "blue"];
var Board = /*#__PURE__*/function () {
  function Board(game) {
    _classCallCheck(this, Board);
    this.width = 8;
    this.height = 16;
    this.game = game;
    this.margin = game.margin;
    this.squareWidth = game.squareWidth;
    this.squareHeight = game.squareHeight;
    this.level = game.level; // we'll do levels 0 through 20
    this.numberViruses = 4 * (this.level + 1);
    this.grid = this.createEmptyGrid();
    this.viruses = []; // this will only be updated once; game keeps track of viruses
  }

  // methods for populating board at beginning of game
  return _createClass(Board, [{
    key: "createEmptyGrid",
    value: function createEmptyGrid() {
      var _this = this;
      var grid = _toConsumableArray(Array(this.height)).map(function (row) {
        return Array(_this.width).fill(null);
      });
      return grid;
    }
  }, {
    key: "populateViruses",
    value: function populateViruses() {
      var total = this.numberViruses; // calculated in constructor as 4 + (level * 4)
      var added = 0;

      // only want to add viruses to uppermost rows if the level is very high
      var rowAdjustment = 4 - Math.floor(this.level / 5); // level btwn 0 and 20

      var lowestRow = 3 + rowAdjustment;
      var rowRange = 16 - lowestRow;
      while (added < total) {
        var row = Math.floor(Math.random() * rowRange) + lowestRow;
        var column = Math.floor(Math.random() * this.width);
        // COLORS is a class constant, an array: ["red", "yellow", "blue"]
        var color = COLORS[Math.floor(Math.random() * 3)];
        if (this.grid[row][column] === null) {
          // only fill empty spaces
          var newVirus = new _virus__WEBPACK_IMPORTED_MODULE_0__["default"]({
            game: this.game,
            color: color,
            coordinates: [row, column]
          });
          this.grid[row][column] = newVirus;
          this.viruses.push(newVirus);
          added += 1;
        }
      }
      return this.viruses;
    }

    // methods for determining position, finding empty postns, saving pill to board
  }, {
    key: "getPosition",
    value: function getPosition(coords) {
      var margin = this.margin;
      var bottleSide = 24;
      var bottleTop = 115;
      var _coords = _slicedToArray(coords, 2),
        yCoord = _coords[0],
        xCoord = _coords[1];
      var xPos = margin + bottleSide + xCoord * (this.squareWidth + margin);
      var yPos = margin + bottleTop + yCoord * (this.squareHeight + margin);
      return {
        x: xPos,
        y: yPos
      };
    }
  }, {
    key: "isEmpty",
    value: function isEmpty(coords) {
      // coords is an array in form of [row, column]
      var _coords2 = _slicedToArray(coords, 2),
        row = _coords2[0],
        column = _coords2[1];
      if (column < 0 || column > 7) return false; // outside of board
      if (row < 0 || row > 15) return false; // outside of board

      if (this.grid[row][column] === null) {
        return true;
      } else {
        return false;
      }
    }
  }, {
    key: "boardFull",
    value: function boardFull() {
      if (this.grid[0][3] || this.grid[0][4]) return true;
      return false;
    }
  }, {
    key: "recordPill",
    value: function recordPill(pill) {
      var _pill$coordinates = _slicedToArray(pill.coordinates, 2),
        row = _pill$coordinates[0],
        column = _pill$coordinates[1];
      var rotation = pill.rotation;
      var orientation = pill.orientation;
      var c0 = pill.c0;
      var c1 = pill.c1;
      if (orientation === "horizontal") {
        var leftCoord = [row, column];
        var rightCoord = [row, column + 1];
        if (rotation === 0) {
          this.grid[row][column] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c0,
            coordinates: leftCoord,
            game: this.game,
            pill: pill,
            otherHalf: rightCoord
          });
          this.grid[row][column + 1] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c1,
            coordinates: rightCoord,
            game: this.game,
            pill: pill,
            otherHalf: leftCoord
          });
        } else if (rotation === 180) {
          this.grid[row][column] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c1,
            coordinates: leftCoord,
            game: this.game,
            pill: pill,
            otherHalf: rightCoord
          });
          this.grid[row][column + 1] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c0,
            coordinates: rightCoord,
            game: this.game,
            pill: pill,
            otherHalf: leftCoord
          });
        }
      } else if (orientation === "vertical") {
        var topCoord = [row - 1, column];
        var bottomCoord = [row, column];
        if (rotation === 90) {
          this.grid[row - 1][column] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c0,
            coordinates: topCoord,
            game: this.game,
            pill: pill,
            otherHalf: bottomCoord
          });
          this.grid[row][column] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c1,
            coordinates: bottomCoord,
            game: this.game,
            pill: pill,
            otherHalf: topCoord
          });
        } else if (rotation === 270) {
          this.grid[row - 1][column] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c1,
            coordinates: topCoord,
            game: this.game,
            pill: pill,
            otherHalf: bottomCoord
          });
          this.grid[row][column] = new _dose__WEBPACK_IMPORTED_MODULE_1__["default"]({
            color: c0,
            coordinates: bottomCoord,
            game: this.game,
            pill: pill,
            otherHalf: topCoord
          });
        }
      }
    }

    // methods for detecting 4+ of one color in a row (vert. or horiz.)
  }, {
    key: "checkFourDown",
    value: function checkFourDown(coords) {
      var _coords3 = _slicedToArray(coords, 2),
        row = _coords3[0],
        column = _coords3[1];
      var sqNumber = 1;
      var squares = [coords];
      var color = this.grid[row][column].color;
      var currRow = row;
      var sameColor = true;
      while (sameColor && currRow <= 14) {
        currRow += 1;
        var currSquare = this.grid[currRow][column];
        if (currSquare) {
          var currColor = this.grid[currRow][column].color;
          if (currColor === color) {
            sqNumber += 1;
            squares.push([currRow, column]);
          } else {
            sameColor = false;
          }
        } else {
          sameColor = false;
        }
      }
      if (sqNumber >= 4) {
        return squares;
      } else {
        return false;
      }
    }
  }, {
    key: "checkFourAcross",
    value: function checkFourAcross(coords) {
      var _coords4 = _slicedToArray(coords, 2),
        row = _coords4[0],
        column = _coords4[1];
      var sqNumber = 1;
      var squares = [coords];
      var color = this.grid[row][column].color;
      var currCol = column;
      var sameColor = true;
      while (sameColor && currCol <= 6) {
        currCol += 1;
        var currSquare = this.grid[row][currCol];
        if (currSquare) {
          var currColor = this.grid[row][currCol].color;
          if (currColor === color) {
            sqNumber += 1;
            squares.push([row, currCol]);
          } else {
            sameColor = false;
          }
        } else {
          sameColor = false;
        }
      }
      if (sqNumber >= 4) {
        return squares;
      } else {
        return false;
      }
    }
  }, {
    key: "coordInArray",
    value: function coordInArray(coord, array) {
      return array.some(function (ele) {
        return ele[0] === coord[0] && ele[1] === coord[1];
      });
    }
  }, {
    key: "findFours",
    value: function findFours() {
      var _this2 = this;
      var fours = [];
      for (var row = 0; row <= 15; row++) {
        for (var col = 0; col <= 7; col++) {
          var coords = [row, col];
          if (!this.isEmpty(coords)) {
            var downResult = this.checkFourDown(coords);
            var acrossResult = this.checkFourAcross(coords);
            if (downResult) {
              fours = fours.concat(downResult);
            }
            if (acrossResult) {
              fours = fours.concat(acrossResult);
            }
          }
        }
      }
      if (fours.length === 0) return null;
      var result = []; // need to eliminate duplicate coordinates from result

      fours.forEach(function (coord) {
        if (!_this2.coordInArray(coord, result)) {
          result.push(coord);
        }
      });
      return result;
    }

    // isVirus(coord) {

    // }
  }, {
    key: "deleteFromBoard",
    value: function deleteFromBoard(coordArray) {
      var scoreMultiplier = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var that = this;
      var virusCount = 0;
      coordArray.forEach(function (coord) {
        var _coord = _slicedToArray(coord, 2),
          row = _coord[0],
          column = _coord[1];
        var item = that.grid[row][column];
        if (item instanceof _virus__WEBPACK_IMPORTED_MODULE_0__["default"]) virusCount += 1;
        if (item instanceof _dose__WEBPACK_IMPORTED_MODULE_1__["default"] && item.pill) {
          var pill = item.pill;
          var otherHalfCoord = item.otherHalf;
          var _otherHalfCoord = _slicedToArray(otherHalfCoord, 2),
            doseRow = _otherHalfCoord[0],
            doseCol = _otherHalfCoord[1];
          var dose = that.grid[doseRow][doseCol];

          // delete pill
          pill.deleteFromGame();
          dose.pill = null;
          dose.otherHalf = null;

          // add dose to game to display
          dose.single = true;
          dose.addToGame();
        } else {
          item.deleteFromGame();
        }
        that.grid[row][column] = null;
      });
      if (virusCount > 0) {
        var points = Math.pow(3, virusCount) * 100 + scoreMultiplier;
        if (points > 5000) points = 5000;
        this.game.score += points;
        this.game.onVirusClear(virusCount);
      }
    }
  }, {
    key: "applyGravity",
    value: function applyGravity() {
      var _this3 = this;
      return new Promise(function (resolve, reject) {
        var canFall = false;
        for (var row = 14; row >= 0; row--) {
          for (var col = 0; col <= 7; col++) {
            var currItem = _this3.grid[row][col];
            var applied;
            if (currItem instanceof _dose__WEBPACK_IMPORTED_MODULE_1__["default"] && currItem.pill) {
              var pill = currItem.pill;
              applied = pill.applyGravity();
              if (applied) canFall = true;
            } else if (currItem instanceof _dose__WEBPACK_IMPORTED_MODULE_1__["default"] && currItem.single) {
              applied = currItem.applyGravity();
              if (applied) canFall = true;
            }
          }
        }
        if (canFall) {
          window.setTimeout(function () {
            _this3.applyGravity().then(function () {
              resolve(true);
            });
          }, 250);
        } else {
          window.setTimeout(function () {
            resolve(true);
          }, 100);
        }
      });
    }
  }, {
    key: "clearFours",
    value: function clearFours() {
      var scoreMultiplier = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var toClear = this.findFours();
      if (toClear) {
        this.deleteFromBoard(toClear, scoreMultiplier);
      }
    }
  }]);
}();


/***/ }),

/***/ "./src/dose.js":
/*!*********************!*\
  !*** ./src/dose.js ***!
  \*********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Dose; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var DOSE_SPRITES = {
  single: {
    red: [0, 40, 7, 7],
    yellow: [8, 40, 7, 7],
    blue: [16, 40, 7, 7]
  },
  empty: {
    red: [0, 48, 7, 7],
    yellow: [8, 48, 7, 7],
    blue: [16, 48, 7, 7]
  }
};
var Dose = /*#__PURE__*/function () {
  function Dose(options) {
    _classCallCheck(this, Dose);
    this.color = options.color;
    this.coordinates = options.coordinates;
    this.pill = options.pill || null;
    this.otherHalf = options.otherHalf || null;
    this.single = options.single || false;
    this.garbage = options.garbage || false;
    this.game = options.game;
    this.spritesheet = this.game.spritesheet;
    this.position = this.game.board.getPosition(this.coordinates);
    this.width = options.game.squareWidth;
    this.height = options.game.squareHeight;
  }
  return _createClass(Dose, [{
    key: "addToGame",
    value: function addToGame() {
      this.game.singleDoses.push(this);
      this.game.gameObjects.push(this);
    }
  }, {
    key: "deleteFromGame",
    value: function deleteFromGame() {
      var singleDoseIndex = this.game.singleDoses.indexOf(this);
      var gameObjectsIndex = this.game.gameObjects.indexOf(this);
      this.game.singleDoses.splice(singleDoseIndex, 1);
      this.game.gameObjects.splice(gameObjectsIndex, 1);
    }
  }, {
    key: "canDrop",
    value: function canDrop() {
      if (!this.single) {
        console.log('this method is not for pills!!!!');
        return null;
      }
      var _this$coordinates = _slicedToArray(this.coordinates, 2),
        currRow = _this$coordinates[0],
        currCol = _this$coordinates[1];
      var nextRow = currRow + 1;
      if (this.game.board.isEmpty([nextRow, currCol])) {
        return true;
      } else {
        return false;
      }
    }
  }, {
    key: "applyGravity",
    value: function applyGravity() {
      if (!this.single) {
        console.log('this method is not for pills!!!!');
        return null;
      }
      if (this.canDrop()) {
        var _this$coordinates2 = _slicedToArray(this.coordinates, 2),
          currRow = _this$coordinates2[0],
          currCol = _this$coordinates2[1];
        var nextRow = currRow + 1;
        this.coordinates[0] += 1;
        this.position = this.game.board.getPosition(this.coordinates);
        this.game.board.grid[currRow][currCol] = null;
        this.game.board.grid[nextRow][currCol] = this;
        return true;
      }
      return false;
    }

    // display for single doses only
  }, {
    key: "getSprite",
    value: function getSprite() {
      var color = this.color;
      return DOSE_SPRITES.single[color];
    }
  }, {
    key: "update",
    value: function update(timestamp) {}
  }, {
    key: "draw",
    value: function draw(ctx) {
      if (this.garbage) {
        ctx.fillStyle = "#777";
        ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
        ctx.strokeStyle = "#444";
        ctx.strokeRect(this.position.x, this.position.y, this.width, this.height);
        return;
      }
      var sprite = this.getSprite();
      ctx.drawImage(this.spritesheet, sprite[0], sprite[1], sprite[2], sprite[3], this.position.x, this.position.y, this.width, this.height);
    }
  }]);
}();


/***/ }),

/***/ "./src/drmario.js":
/*!************************!*\
  !*** ./src/drmario.js ***!
  \************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./game */ "./src/game.js");
/* harmony import */ var _mario__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mario */ "./src/mario.js");
/* harmony import */ var _input__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./input */ "./src/input.js");
/* harmony import */ var _soundboard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./soundboard */ "./src/soundboard.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? (c > 1 && (G.n = c < 3 ? -1 : u), d(c, u)) : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }




var GAME_WIDTH = 250;
var GAME_HEIGHT = 492;
var MARGIN = 3;
var SQR_WIDTH = 25 - MARGIN;
var SQR_HEIGHT = 22 - MARGIN;
var BOTTLE = [153, 290, 78, 174];
var configureCanvasResolution = function configureCanvasResolution(canvas, context, logicalWidth, logicalHeight) {
  var bounds = canvas.getBoundingClientRect();
  var pixelRatio = window.devicePixelRatio || 1;
  var displayScale = Math.max(1, bounds.width / logicalWidth, bounds.height / logicalHeight);
  var scale = Math.min(4, Math.max(pixelRatio, displayScale * pixelRatio));
  canvas.width = Math.ceil(logicalWidth * scale);
  canvas.height = Math.ceil(logicalHeight * scale);
  context.setTransform(canvas.width / logicalWidth, 0, 0, canvas.height / logicalHeight, 0, 0);
  context.imageSmoothingEnabled = false;
};
var printName = function printName(input) {
  var name = "KEVIN MOCH";
  var timing = 100;
  setTimeout(function () {
    for (var i = 1; i <= name.length; i++) {
      (function (index) {
        setTimeout(function () {
          input.innerText = name.slice(0, index);
        }, timing * index);
      })(i);
    }
  }, 1000);
};
var getLevel = function getLevel(num) {
  switch (num) {
    case 1:
      return "Slow";
    case 2:
      return "Medium";
    case 3:
      return "Fast";
    case 4:
      return "Faster";
    case 5:
      return "Fastest";
    default:
      return "Slow";
  }
};
document.addEventListener('DOMContentLoaded', function () {
  var createdBy = document.getElementById('created-by');
  var myName = document.getElementById('kevin-moch');
  window.setTimeout(function () {
    createdBy.style.opacity = 1;
    printName(myName);
  }, 100);
  var boardsContainer = document.getElementById("game-boards");
  var mainMenu = document.getElementById("main-menu");
  var gameScreen = document.getElementById("game-screen");
  var startButton = document.getElementById("start-button");
  var continueButton = document.getElementById("continue-button");
  var pauseMenuButton = document.getElementById("pause-menu-button");
  var pauseMenu = document.getElementById("pause-menu");
  var resumeButton = document.getElementById("resume-button");
  var returnToMenuButton = document.getElementById("return-to-menu-button");
  var endgamePopup = document.getElementById("endgame-popup");
  var endgameMessage = document.getElementById("endgame-message");
  var openMenuButton = document.getElementById("open-menu-button");
  var mainMenuStatus = document.getElementById("main-menu-status");
  var matchStatus = document.getElementById("match-status");
  var playersSelect = document.getElementById("player-count");
  var garbageToggle = document.getElementById("garbage-enabled");
  var fullscreenButtons = [document.getElementById("fullscreen-button"), document.getElementById("game-fullscreen-button")];
  var miscellaneous = document.getElementById("miscellaneous");
  var spritesheet = document.getElementById("spritesheet");
  var soundboard = new _soundboard__WEBPACK_IMPORTED_MODULE_3__["default"]();
  var games = [];
  var matchId = 0;
  var matchEnded = true;
  var resizeGameCanvases = function resizeGameCanvases() {};
  window.addEventListener("resize", function () {
    return resizeGameCanvases();
  });
  var controlLayouts = [{
    label: "Player 1 keyboard controls",
    keys: [{
      key: "U",
      action: "Rotate left",
      row: 1,
      column: 2
    }, {
      key: "I",
      action: "Rotate right",
      row: 1,
      column: 3
    }, {
      key: "J",
      action: "Move left",
      row: 2,
      column: 1
    }, {
      key: "K",
      action: "Drop",
      row: 2,
      column: 2
    }, {
      key: "L",
      action: "Move right",
      row: 2,
      column: 3
    }]
  }, {
    label: "Player 2 WASD controls",
    keys: [{
      key: "Q",
      action: "Rotate left",
      row: 1,
      column: 1
    }, {
      key: "W",
      action: "Rotate",
      row: 1,
      column: 2
    }, {
      key: "E",
      action: "Rotate right",
      row: 1,
      column: 3
    }, {
      key: "A",
      action: "Move left",
      row: 2,
      column: 1
    }, {
      key: "S",
      action: "Drop",
      row: 2,
      column: 2
    }, {
      key: "D",
      action: "Move right",
      row: 2,
      column: 3
    }]
  }, {
    label: "Player 3 keyboard controls",
    keys: [{
      key: "RS",
      action: "Rotate back",
      row: 1,
      column: 1
    }, {
      key: "↑",
      action: "Rotate",
      row: 1,
      column: 2
    }, {
      key: "←",
      action: "Move left",
      row: 2,
      column: 1
    }, {
      key: "↓",
      action: "Drop",
      row: 2,
      column: 2
    }, {
      key: "→",
      action: "Move right",
      row: 2,
      column: 3
    }]
  }, {
    label: "Player 4 numpad controls",
    keys: [{
      key: "7",
      action: "Rotate left",
      row: 1,
      column: 1
    }, {
      key: "9",
      action: "Rotate right",
      row: 1,
      column: 3
    }, {
      key: "4",
      action: "Move left",
      row: 2,
      column: 1
    }, {
      key: "5",
      action: "Drop",
      row: 2,
      column: 2
    }, {
      key: "6",
      action: "Move right",
      row: 2,
      column: 3
    }]
  }];
  var createPlayerSettings = function createPlayerSettings(playerIndex) {
    var playerNumber = playerIndex + 1;
    var slot = document.createElement("section");
    slot.className = "player-setting";
    slot.setAttribute("aria-labelledby", "player-".concat(playerNumber, "-title"));
    var title = document.createElement("h3");
    title.id = "player-".concat(playerNumber, "-title");
    title.innerText = "PLAYER ".concat(playerNumber);
    slot.appendChild(title);
    var controllerStatus = document.createElement("p");
    controllerStatus.className = "controller-status";
    controllerStatus.setAttribute("role", "status");
    controllerStatus.innerText = "No controller connected";
    slot.appendChild(controllerStatus);
    var levelLabel = document.createElement("label");
    levelLabel.htmlFor = "player-".concat(playerNumber, "-level");
    levelLabel.innerText = "STARTING LEVEL";
    slot.appendChild(levelLabel);
    var levelInput = document.createElement("input");
    levelInput.id = "player-".concat(playerNumber, "-level");
    levelInput.type = "range";
    levelInput.min = "0";
    levelInput.max = "20";
    levelInput.value = "0";
    var levelOutput = document.createElement("output");
    levelOutput.htmlFor = levelInput.id;
    levelOutput.innerText = levelInput.value;
    levelInput.addEventListener("input", function () {
      levelOutput.innerText = levelInput.value;
    });
    slot.appendChild(levelInput);
    slot.appendChild(levelOutput);
    var speedLabel = document.createElement("label");
    speedLabel.htmlFor = "player-".concat(playerNumber, "-speed");
    speedLabel.innerText = "SPEED";
    slot.appendChild(speedLabel);
    var speedInput = document.createElement("input");
    speedInput.id = "player-".concat(playerNumber, "-speed");
    speedInput.type = "range";
    speedInput.min = "1";
    speedInput.max = "5";
    speedInput.value = "1";
    var speedOutput = document.createElement("output");
    speedOutput.htmlFor = speedInput.id;
    speedOutput.innerText = getLevel(parseInt(speedInput.value, 10));
    speedInput.addEventListener("input", function () {
      speedOutput.innerText = getLevel(parseInt(speedInput.value, 10));
    });
    slot.appendChild(speedInput);
    slot.appendChild(speedOutput);
    document.getElementById("player-settings").appendChild(slot);
    return {
      levelInput: levelInput,
      speedInput: speedInput,
      controllerStatus: controllerStatus
    };
  };
  var playerSettings = Array.from({
    length: 4
  }, function (_, index) {
    return createPlayerSettings(index);
  });
  var createPlayerControls = function createPlayerControls(playerNumber) {
    var layout = controlLayouts[playerNumber - 1];
    var controls = document.createElement("div");
    controls.className = "player-controls";
    controls.setAttribute("role", "img");
    controls.setAttribute("aria-label", layout.label);
    var keyboardPad = document.createElement("div");
    keyboardPad.className = "keyboard-control-pad";
    keyboardPad.setAttribute("aria-hidden", "true");
    layout.keys.forEach(function (_ref) {
      var key = _ref.key,
        action = _ref.action,
        row = _ref.row,
        column = _ref.column;
      var keyCap = document.createElement("span");
      var rotationKey = action.toLowerCase().includes("rotate");
      keyCap.className = rotationKey ? "control-key control-key-rotation" : "control-key control-key-movement";
      keyCap.innerText = key;
      keyCap.title = action;
      keyCap.style.gridRow = row;
      keyCap.style.gridColumn = column;
      keyboardPad.appendChild(keyCap);
    });
    var gamepadIcon = document.createElement("span");
    gamepadIcon.className = "gamepad-control-icon";
    gamepadIcon.setAttribute("aria-hidden", "true");
    gamepadIcon.hidden = true;
    gamepadIcon.innerText = "🎮";
    controls.appendChild(keyboardPad);
    controls.appendChild(gamepadIcon);
    return controls;
  };
  var updatePlayerControls = function updatePlayerControls() {
    var gamepads = Object(_input__WEBPACK_IMPORTED_MODULE_2__["getConnectedGamepads"])();
    playerSettings.forEach(function (_ref2, index) {
      var controllerStatus = _ref2.controllerStatus;
      var connected = Boolean(gamepads[index]);
      controllerStatus.innerText = connected ? "Controller connected" : "No controller connected";
      controllerStatus.classList.toggle("connected", connected);
    });
    boardsContainer.querySelectorAll(".player-controls").forEach(function (controls, index) {
      var connected = Boolean(gamepads[index]);
      controls.querySelector(".keyboard-control-pad").hidden = connected;
      controls.querySelector(".gamepad-control-icon").hidden = !connected;
      controls.setAttribute("aria-label", connected ? "Player ".concat(index + 1, " controller controls") : controlLayouts[index].label);
    });
  };
  window.addEventListener("gamepadconnected", updatePlayerControls);
  window.addEventListener("gamepaddisconnected", updatePlayerControls);
  window.addEventListener("focus", updatePlayerControls);
  document.addEventListener("visibilitychange", updatePlayerControls);
  var startMatch = function startMatch() {
    var thisMatch = ++matchId;
    var playerCount = parseInt(playersSelect.value, 10);
    var garbageEnabled = garbageToggle.checked;
    var contexts = [];
    games.forEach(function (game) {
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
    for (var index = 0; index < playerCount; index++) {
      var playerNumber = index + 1;
      var level = parseInt(playerSettings[index].levelInput.value, 10);
      var card = document.createElement("article");
      card.className = "player-board";
      var boardHeader = document.createElement("div");
      boardHeader.className = "player-board-header";
      boardHeader.appendChild(createPlayerControls(playerNumber));
      var heading = document.createElement("h2");
      heading.innerText = "PLAYER ".concat(playerNumber);
      boardHeader.appendChild(heading);
      card.appendChild(boardHeader);
      var screenRow = document.createElement("div");
      screenRow.className = "player-screen-row";
      var marioFrame = document.createElement("div");
      marioFrame.className = "player-mario-frame";
      marioFrame.setAttribute("aria-hidden", "true");
      var marioCanvas = document.createElement("canvas");
      marioCanvas.className = "player-mario-canvas";
      marioCanvas.width = 170;
      marioCanvas.height = 150;
      marioFrame.appendChild(marioCanvas);
      screenRow.appendChild(marioFrame);
      var canvas = document.createElement("canvas");
      canvas.className = "player-screen";
      canvas.width = GAME_WIDTH;
      canvas.height = GAME_HEIGHT;
      canvas.setAttribute("aria-label", "Player ".concat(playerNumber, " game board"));
      screenRow.appendChild(canvas);
      card.appendChild(screenRow);
      var stats = document.createElement("div");
      stats.className = "player-stats";
      stats.innerHTML = "\n        <div>LEVEL <span data-stat=\"level\">".concat(level, "</span></div>\n        <div>VIRUSES <span data-stat=\"viruses\">0</span></div>\n        <div>SCORE <span data-stat=\"score\">0</span></div>\n        <div>GARBAGE <span data-stat=\"garbage\">0</span></div>\n      ");
      card.appendChild(stats);
      var previewLabel = document.createElement("div");
      previewLabel.className = "next-label";
      previewLabel.innerText = "NEXT";
      var preview = document.createElement("canvas");
      preview.className = "next-pill";
      preview.width = 80;
      preview.height = 30;
      previewLabel.appendChild(preview);
      card.appendChild(previewLabel);
      boardsContainer.appendChild(card);
      var canvasContext = canvas.getContext("2d");
      var marioContext = marioCanvas.getContext("2d");
      var previewContext = preview.getContext("2d");
      contexts.push({
        canvas: canvas,
        canvasContext: canvasContext,
        marioCanvas: marioCanvas,
        mario: new _mario__WEBPACK_IMPORTED_MODULE_1__["default"]({
          spritesheet: miscellaneous
        }),
        marioContext: marioContext,
        preview: preview,
        previewContext: previewContext,
        card: card,
        displays: {
          level: stats.querySelector('[data-stat="level"]'),
          viruses: stats.querySelector('[data-stat="viruses"]'),
          score: stats.querySelector('[data-stat="score"]'),
          garbage: stats.querySelector('[data-stat="garbage"]')
        }
      });
    }
    resizeGameCanvases = function resizeGameCanvases() {
      contexts.forEach(function (context) {
        configureCanvasResolution(context.canvas, context.canvasContext, GAME_WIDTH, GAME_HEIGHT);
        configureCanvasResolution(context.marioCanvas, context.marioContext, 170, 150);
        configureCanvasResolution(context.preview, context.previewContext, 80, 30);
      });
    };
    resizeGameCanvases();
    updatePlayerControls();
    var onFinish = function onFinish(game, result) {
      if (thisMatch !== matchId || matchEnded) return;
      var card = contexts[game.playerNumber - 1].card;
      card.classList.add(result === "lost" ? "player-lost" : "player-won");
      if (result === "won") {
        endMatch(playerCount === 1 ? "You cleared the bottle!" : "Player ".concat(game.playerNumber, " wins!"));
        return;
      }
      if (playerCount === 1) {
        endMatch("Game over. Try again!");
        return;
      }
      var activeGames = games.filter(function (player) {
        return !player.finished;
      });
      if (activeGames.length === 1) {
        endMatch("Player ".concat(activeGames[0].playerNumber, " wins!"));
      } else if (activeGames.length === 0) {
        endMatch("All players are out!");
      }
    };
    var _loop = function _loop() {
      var playerNumber = _index + 1;
      var _playerSettings$_inde = playerSettings[_index],
        levelInput = _playerSettings$_inde.levelInput,
        speedInput = _playerSettings$_inde.speedInput;
      var game = new _game__WEBPACK_IMPORTED_MODULE_0__["default"](GAME_WIDTH, GAME_HEIGHT, MARGIN, SQR_WIDTH, SQR_HEIGHT, spritesheet, parseInt(levelInput.value, 10), parseInt(speedInput.value, 10), {
        playerNumber: playerNumber,
        playerCount: playerCount,
        garbageEnabled: garbageEnabled,
        displays: contexts[_index].displays,
        onFinish: onFinish,
        onGarbage: function onGarbage(amount) {
          if (thisMatch !== matchId || matchEnded) return;
          for (var offset = 1; offset < games.length; offset++) {
            var target = games[(game.playerNumber - 1 + offset) % games.length];
            if (!target.finished) {
              target.receiveGarbage(amount);
              break;
            }
          }
        }
      });
      games.push(game);
    };
    for (var _index = 0; _index < playerCount; _index++) {
      _loop();
    }
    games.forEach(function (game) {
      return game.start();
    });
    var _gameLoop = function gameLoop(timestamp) {
      if (thisMatch !== matchId) return;
      updatePlayerControls();
      games.forEach(function (game, index) {
        var context = contexts[index];
        var ctx = context.canvasContext;
        ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
        ctx.drawImage(miscellaneous, BOTTLE[0], BOTTLE[1], BOTTLE[2], BOTTLE[3], 0, 0, GAME_WIDTH, GAME_HEIGHT);
        game.update(timestamp);
        game.draw(ctx);
        context.mario.update(timestamp);
        context.mario.draw(context.marioContext);
        context.previewContext.clearRect(0, 0, 80, 30);
        if (game.nextPill) game.nextPill.drawNextPill(context.previewContext);
      });
      if (!matchEnded) requestAnimationFrame(_gameLoop);
    };
    requestAnimationFrame(_gameLoop);
  };
  var endMatch = function endMatch(message) {
    matchEnded = true;
    matchStatus.innerText = message;
    continueButton.hidden = true;
    endgameMessage.innerText = message;
    games.forEach(function (game) {
      if (!game.finished) game.finish("cancelled");
    });
    pauseMenu.hidden = true;
    endgamePopup.hidden = false;
  };
  var menuStatusFrame = null;
  var _updateMenuControllerStatuses = function updateMenuControllerStatuses() {
    if (mainMenu.hidden) {
      menuStatusFrame = null;
      return;
    }
    updatePlayerControls();
    menuStatusFrame = window.requestAnimationFrame(_updateMenuControllerStatuses);
  };
  var showMainMenu = function showMainMenu(message) {
    mainMenu.hidden = false;
    gameScreen.hidden = true;
    pauseMenu.hidden = true;
    endgamePopup.hidden = true;
    continueButton.hidden = matchEnded || games.length === 0;
    mainMenuStatus.innerText = message;
    if (menuStatusFrame === null) {
      menuStatusFrame = window.requestAnimationFrame(_updateMenuControllerStatuses);
    }
  };
  var startNewGame = function startNewGame() {
    if (!miscellaneous.complete || !spritesheet.complete) {
      mainMenuStatus.innerText = "Game artwork is still loading.";
      return;
    }
    startMatch();
  };
  var continueMatch = function continueMatch() {
    if (games.length === 0 || matchEnded) return;
    games.forEach(function (game) {
      game.paused = false;
    });
    matchStatus.innerText = "";
    mainMenu.hidden = true;
    gameScreen.hidden = false;
    resizeGameCanvases();
    pauseMenu.hidden = true;
  };
  var toggleFullscreen = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var detail, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            if (!document.fullscreenElement) {
              _context.n = 3;
              break;
            }
            if (document.exitFullscreen) {
              _context.n = 1;
              break;
            }
            throw new Error("Fullscreen exit is not supported by this browser.");
          case 1:
            _context.n = 2;
            return document.exitFullscreen();
          case 2:
            _context.n = 5;
            break;
          case 3:
            if (document.documentElement.requestFullscreen) {
              _context.n = 4;
              break;
            }
            throw new Error("Fullscreen is not supported by this browser.");
          case 4:
            _context.n = 5;
            return document.documentElement.requestFullscreen();
          case 5:
            _context.n = 7;
            break;
          case 6:
            _context.p = 6;
            _t = _context.v;
            detail = _t instanceof Error ? _t.message : String(_t);
            mainMenuStatus.innerText = "Could not change fullscreen: ".concat(detail);
            matchStatus.innerText = "Could not change fullscreen: ".concat(detail);
          case 7:
            return _context.a(2);
        }
      }, _callee, null, [[0, 6]]);
    }));
    return function toggleFullscreen() {
      return _ref3.apply(this, arguments);
    };
  }();
  var updateFullscreenButtons = function updateFullscreenButtons() {
    var isFullscreen = Boolean(document.fullscreenElement);
    fullscreenButtons.forEach(function (button) {
      button.innerText = isFullscreen ? "EXIT FULL SCREEN" : "FULL SCREEN";
      button.setAttribute("aria-pressed", String(isFullscreen));
    });
  };
  startButton.addEventListener("click", startNewGame);
  continueButton.addEventListener("click", continueMatch);
  resumeButton.addEventListener("click", continueMatch);
  returnToMenuButton.addEventListener("click", function () {
    games.forEach(function (game) {
      if (!game.finished) game.paused = true;
    });
    showMainMenu("Game paused. Continue it or start a new game.");
  });
  openMenuButton.addEventListener("click", function () {
    showMainMenu("Set up your players and start a new game.");
  });
  pauseMenuButton.addEventListener("click", function () {
    games.forEach(function (game) {
      game.paused = true;
    });
    matchStatus.innerText = "PAUSED";
    pauseMenu.hidden = false;
  });
  fullscreenButtons.forEach(function (button) {
    button.addEventListener("click", toggleFullscreen);
  });
  document.addEventListener("fullscreenchange", function () {
    updateFullscreenButtons();
    resizeGameCanvases();
  });
  updateFullscreenButtons();
  updatePlayerControls();
  menuStatusFrame = window.requestAnimationFrame(_updateMenuControllerStatuses);
  if (miscellaneous.complete && spritesheet.complete) {
    mainMenuStatus.innerText = "Choose players and settings, then start a game.";
  } else {
    var assetsLoaded = function assetsLoaded() {
      if (miscellaneous.complete && spritesheet.complete) {
        mainMenuStatus.innerText = "Choose players and settings, then start a game.";
      }
    };
    miscellaneous.addEventListener("load", assetsLoaded);
    spritesheet.addEventListener("load", assetsLoaded);
  }
});

/***/ }),

/***/ "./src/game.js":
/*!*********************!*\
  !*** ./src/game.js ***!
  \*********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Game; });
/* harmony import */ var _input__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./input */ "./src/input.js");
/* harmony import */ var _board__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./board */ "./src/board.js");
/* harmony import */ var _pill__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./pill */ "./src/pill.js");
/* harmony import */ var _dose__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./dose */ "./src/dose.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }




var COLORS = ["red", "yellow", "blue"];
var Game = /*#__PURE__*/function () {
  function Game(gameWidth, gameHeight, margin, squareWidth, squareHeight, spritesheet, level, speed) {
    var options = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : {};
    _classCallCheck(this, Game);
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
    this.pillFalling = false;
    this.pendingGarbage = 0;
    this.score = 0;
    this.board = new _board__WEBPACK_IMPORTED_MODULE_1__["default"](this);
    this.viruses = this.board.populateViruses();
    this.fallenPills = [];
    this.singleDoses = [];
    this.currentPill = this.generatePill();
    this.nextPill = this.generatePill();
  }
  return _createClass(Game, [{
    key: "start",
    value: function start() {
      this.updateDisplays();
      this.gameObjects = [].concat(_toConsumableArray(this.viruses), _toConsumableArray(this.fallenPills), _toConsumableArray(this.singleDoses), [this.currentPill]);
      this.currentHandler = new _input__WEBPACK_IMPORTED_MODULE_0__["default"](this.currentPill, this.playerNumber - 1, this.playerCount);
    }
  }, {
    key: "updateDisplays",
    value: function updateDisplays() {
      if (this.displays.level) this.displays.level.innerText = this.level;
      if (this.displays.viruses) this.displays.viruses.innerText = this.viruses.length;
      if (this.displays.score) this.displays.score.innerText = this.score;
      if (this.displays.garbage) this.displays.garbage.innerText = this.pendingGarbage;
    }
  }, {
    key: "onVirusClear",
    value: function onVirusClear(virusCount) {
      if (!this.garbageEnabled || !this.onGarbage) return;
      this.onGarbage(Math.max(1, Math.floor(virusCount / 4)));
    }
  }, {
    key: "receiveGarbage",
    value: function receiveGarbage(amount) {
      this.pendingGarbage += amount;
      this.updateDisplays();
    }
  }, {
    key: "addPendingGarbage",
    value: function addPendingGarbage() {
      while (this.pendingGarbage > 0) {
        var startColumn = Math.floor(Math.random() * this.board.width);
        var placed = false;
        for (var offset = 0; offset < this.board.width; offset++) {
          var column = (startColumn + offset) % this.board.width;
          for (var row = this.board.height - 1; row >= 0; row--) {
            if (this.board.isEmpty([row, column])) {
              var garbage = new _dose__WEBPACK_IMPORTED_MODULE_3__["default"]({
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
  }, {
    key: "finish",
    value: function finish(result) {
      if (this.finished) return;
      this.finished = true;
      this.paused = true;
      if (this.currentHandler) this.currentHandler.removeListener();
      if (this.onFinish) this.onFinish(this, result);
    }
  }, {
    key: "generatePill",
    value: function generatePill() {
      var c0 = COLORS[Math.floor(Math.random() * 3)];
      var c1 = COLORS[Math.floor(Math.random() * 3)];
      var newPill = new _pill__WEBPACK_IMPORTED_MODULE_2__["default"]({
        colors: [c0, c1],
        game: this
      });
      return newPill;
    }
  }, {
    key: "loadNextPill",
    value: function loadNextPill() {
      var that = this;
      window.setTimeout(function () {
        that.currentPill = that.nextPill;
        that.gameObjects.push(that.currentPill);
        that.currentHandler = new _input__WEBPACK_IMPORTED_MODULE_0__["default"](that.currentPill, that.playerNumber - 1, that.playerCount);
        that.nextPill = that.generatePill();
        that.pillFalling = false; // only for passive falling i.e. gravity (not using this currently)
      }, 100);
    }

    // game utility fxx

    // pause() {
    //   if (!this.pillFalling) {
    //     this.paused = !this.paused;
    //   }
    // }
  }, {
    key: "update",
    value: function update(timestamp) {
      if (this.finished || this.paused) return;
      this.updateDisplays();
      this.gameObjects.forEach(function (object) {
        return object.update(timestamp);
      });
      if (this.currentHandler && !this.currentPill.stationary) {
        this.currentHandler.updateKeyboard(timestamp);
        this.currentHandler.updateGamepad(timestamp);
      }
    }
  }, {
    key: "draw",
    value: function draw(ctx) {
      this.gameObjects.forEach(function (object) {
        return object.draw(ctx);
      });
    }
  }]);
}();


/***/ }),

/***/ "./src/input.js":
/*!**********************!*\
  !*** ./src/input.js ***!
  \**********************/
/*! exports provided: getConnectedGamepads, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getConnectedGamepads", function() { return getConnectedGamepads; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return InputHandler; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var getConnectedGamepads = function getConnectedGamepads() {
  if (!navigator.getGamepads) return [];
  return Array.from(navigator.getGamepads()).filter(function (gamepad) {
    return gamepad && gamepad.connected;
  }).sort(function (first, second) {
    return first.index - second.index;
  });
};
var InputHandler = /*#__PURE__*/function () {
  function InputHandler(pill, playerIndex, playerCount) {
    _classCallCheck(this, InputHandler);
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
  return _createClass(InputHandler, [{
    key: "getKeyboardActions",
    value: function getKeyboardActions() {
      var controls = [{
        left: ["KeyJ"],
        right: ["KeyL"],
        down: ["KeyK"],
        flipLeft: ["KeyU"],
        flipRight: ["KeyI"]
      }, {
        left: ["KeyA"],
        right: ["KeyD"],
        down: ["KeyS"],
        flipLeft: ["KeyW", "KeyQ"],
        flipRight: ["KeyE"]
      }, {
        left: ["ArrowLeft"],
        right: ["ArrowRight"],
        down: ["ArrowDown"],
        flipLeft: ["ShiftRight"],
        flipRight: ["ArrowUp"]
      }, {
        left: ["Numpad4"],
        right: ["Numpad6"],
        down: ["Numpad5"],
        flipLeft: ["Numpad7"],
        flipRight: ["Numpad9"]
      }];
      if (this.playerIndex === 0 && this.playerCount === 1) {
        controls[0].left.push("ArrowLeft");
        controls[0].right.push("ArrowRight");
        controls[0].down.push("ArrowDown");
        controls[0].flipRight.push("ArrowUp");
      }
      return controls[this.playerIndex];
    }
  }, {
    key: "handleKeyDown",
    value: function handleKeyDown(event) {
      var controls = this.getKeyboardActions();
      var action = Object.keys(controls).find(function (key) {
        return controls[key].includes(event.code);
      });
      if (!action) return;
      event.preventDefault();
      if (!this.heldKeys[event.code]) {
        this.heldKeys[event.code] = true;
        this.pendingKeyboardAction[action] = true;
      }
    }
  }, {
    key: "handleKeyUp",
    value: function handleKeyUp(event) {
      var controls = this.getKeyboardActions();
      var isControlledKey = Object.keys(controls).some(function (action) {
        return controls[action].includes(event.code);
      });
      if (!isControlledKey) return;
      event.preventDefault();
      this.heldKeys[event.code] = false;
    }
  }, {
    key: "clearKeyboardState",
    value: function clearKeyboardState() {
      this.heldKeys = {};
      this.pendingKeyboardAction = {};
      this.previousKeyboardAction = {};
    }
  }, {
    key: "updateKeyboard",
    value: function updateKeyboard(timestamp) {
      var _this = this;
      var controls = this.getKeyboardActions();
      Object.keys(controls).forEach(function (action) {
        var pressed = controls[action].some(function (code) {
          return _this.heldKeys[code];
        });
        var wasPressed = _this.previousKeyboardAction[action];
        var repeatable = action === "left" || action === "right" || action === "down";
        var lastAction = _this.lastKeyboardAction[action] || 0;
        var shouldPerform = _this.pendingKeyboardAction[action] || pressed && !wasPressed || pressed && repeatable && timestamp - lastAction >= 130;
        if (shouldPerform) {
          _this.performAction(action);
          _this.lastKeyboardAction[action] = timestamp;
        }
        _this.pendingKeyboardAction[action] = false;
        _this.previousKeyboardAction[action] = pressed;
      });
    }
  }, {
    key: "performAction",
    value: function performAction(action) {
      if (action === "left") this.pill.moveLeft();
      if (action === "right") this.pill.moveRight();
      if (action === "down") this.pill.speedDrop();
      if (action === "flipLeft") this.pill.flipLeft();
      if (action === "flipRight") this.pill.flipRight();
    }
  }, {
    key: "updateGamepad",
    value: function updateGamepad(timestamp) {
      var _this2 = this;
      var gamepad = getConnectedGamepads()[this.playerIndex];
      if (!gamepad) return;
      var buttonPressed = function buttonPressed(index) {
        return Boolean(gamepad.buttons[index] && gamepad.buttons[index].pressed);
      };
      var axisX = gamepad.axes[0] || 0;
      var axisY = gamepad.axes[1] || 0;
      var actions = {
        left: axisX < -0.5 || buttonPressed(14),
        right: axisX > 0.5 || buttonPressed(15),
        down: axisY > 0.5 || buttonPressed(13),
        flipLeft: buttonPressed(1),
        flipRight: buttonPressed(0)
      };
      Object.keys(actions).forEach(function (action) {
        var pressed = actions[action];
        var wasPressed = _this2.previousGamepadAction[action];
        var repeatable = action === "left" || action === "right" || action === "down";
        var lastAction = _this2.lastGamepadAction[action] || 0;
        var shouldPerform = pressed && (repeatable ? !wasPressed || timestamp - lastAction >= 130 : !wasPressed);
        if (shouldPerform) {
          _this2.performAction(action);
          _this2.lastGamepadAction[action] = timestamp;
        }
        _this2.previousGamepadAction[action] = pressed;
      });
    }
  }, {
    key: "removeListener",
    value: function removeListener() {
      document.removeEventListener("keydown", this.handleKeyDown);
      document.removeEventListener("keyup", this.handleKeyUp);
      window.removeEventListener("blur", this.clearKeyboardState);
      this.clearKeyboardState();
      this.previousGamepadAction = {};
    }
  }]);
}();


/***/ }),

/***/ "./src/mario.js":
/*!**********************!*\
  !*** ./src/mario.js ***!
  \**********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Mario; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var MARIO_SPRITES = {
  armUp: [0, 176, 25, 39],
  armMid: [25, 176, 25, 39]
};
var MARIO_STANCES = ["armUp", "armMid"];
var SPRITE_SCALE = 3;
var CANVAS_WIDTH = 170;
var Mario = /*#__PURE__*/function () {
  function Mario(options) {
    _classCallCheck(this, Mario);
    this.spritesheet = options.spritesheet;
    this.stance = "armUp";
  }
  return _createClass(Mario, [{
    key: "getSprite",
    value: function getSprite() {
      return MARIO_SPRITES[this.stance];
    }
  }, {
    key: "update",
    value: function update(timestamp) {
      var frame = Math.floor(timestamp / 240) % MARIO_STANCES.length;
      this.stance = MARIO_STANCES[frame];
    }
  }, {
    key: "draw",
    value: function draw(ctx) {
      var sprite = this.getSprite();
      var width = sprite[2] * SPRITE_SCALE;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(this.spritesheet, sprite[0], sprite[1], sprite[2], sprite[3], (CANVAS_WIDTH - width) / 2, 25, width, sprite[3] * SPRITE_SCALE);
    }
  }]);
}();


/***/ }),

/***/ "./src/pill.js":
/*!*********************!*\
  !*** ./src/pill.js ***!
  \*********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Pill; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t["return"]) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
/* game_width = 202 (8sq.);   game_height = 354 (16sq.); */
/* sq_width = 23px (25);      sq_height = 20px (22); */

var COLOR_SPRITES = {
  top: {
    red: [0, 8, 7, 7],
    yellow: [8, 8, 7, 7],
    blue: [16, 8, 7, 7]
  },
  bottom: {
    red: [0, 16, 7, 7],
    yellow: [8, 16, 7, 7],
    blue: [16, 16, 7, 7]
  },
  left: {
    red: [0, 24, 7, 7],
    yellow: [8, 24, 7, 7],
    blue: [16, 24, 7, 7]
  },
  right: {
    red: [0, 32, 7, 7],
    yellow: [8, 32, 7, 7],
    blue: [16, 32, 7, 7]
  },
  single: {
    red: [0, 40, 7, 7],
    yellow: [8, 40, 7, 7],
    blue: [16, 40, 7, 7]
  },
  empty: {
    red: [0, 48, 7, 7],
    yellow: [8, 48, 7, 7],
    blue: [16, 48, 7, 7]
  }
};
var Pill = /*#__PURE__*/function () {
  function Pill(options) {
    _classCallCheck(this, Pill);
    this.gameWidth = options.game.gameWidth;
    this.gameHeight = options.game.gameHeight;
    this.width = options.game.squareWidth;
    this.height = options.game.squareHeight;
    this.margin = options.game.margin;
    this.totalWidth = this.width + this.margin;
    this.totalHeight = this.height + this.margin;
    this.spritesheet = options.game.spritesheet;
    this.board = options.game.board;
    this.game = options.game;
    this.c0 = options.colors[0];
    this.c1 = options.colors[1];
    this.coordinates = [0, 3]; // coordinates[0]= y/row, coordinates[1]= x/col
    this.position = this.board.getPosition(this.coordinates);
    this.rotation = 0;
    this.orientation = this.getOrientation();
    this.lastDrop = null;
    this.dropSpeed = options.game.speed;
    this.stationary = false;
    this.connected = true;
  }

  // methods involved in changing pill's instance variables/own state
  return _createClass(Pill, [{
    key: "getOrientation",
    value: function getOrientation() {
      switch (this.rotation) {
        case 0:
          return "horizontal";
        case 90:
          return "vertical";
        case 180:
          return "horizontal";
        case 270:
          return "vertical";
      }
    }
  }, {
    key: "canMoveLeft",
    value: function canMoveLeft() {
      var _this$coordinates = _slicedToArray(this.coordinates, 2),
        currRow = _this$coordinates[0],
        currCol = _this$coordinates[1];
      var prevRow = currRow - 1;
      var prevCol = currCol - 1;
      if (this.orientation === "horizontal") {
        if (this.board.isEmpty([currRow, prevCol])) {
          return true;
        } else {
          return false;
        }
      } else if (this.orientation === "vertical") {
        if (this.board.isEmpty([currRow, prevCol]) && this.board.isEmpty([prevRow, prevCol])) {
          return true;
        } else {
          return false;
        }
      }
    }
  }, {
    key: "canMoveRight",
    value: function canMoveRight() {
      var _this$coordinates2 = _slicedToArray(this.coordinates, 2),
        currRow = _this$coordinates2[0],
        currCol = _this$coordinates2[1];
      var prevRow = currRow - 1;
      var nextCol = currCol + 1;
      if (this.orientation === "horizontal") {
        if (this.board.isEmpty([currRow, nextCol]) && this.board.isEmpty([currRow, nextCol + 1])) {
          return true;
        } else {
          return false;
        }
      } else if (this.orientation === "vertical") {
        if (this.board.isEmpty([currRow, nextCol]) && this.board.isEmpty([prevRow, nextCol])) {
          return true;
        } else {
          return false;
        }
      }
    }
  }, {
    key: "moveLeft",
    value: function moveLeft() {
      if (this.game.paused) return;
      if (!this.stationary && this.canMoveLeft()) {
        this.coordinates[1] -= 1;
        this.position = this.board.getPosition(this.coordinates);
      }
    }
  }, {
    key: "moveRight",
    value: function moveRight() {
      if (this.game.paused) return;
      if (!this.stationary && this.canMoveRight()) {
        if (this.orientation === "horizontal" && this.coordinates[1] < 6 || this.orientation === "vertical" && this.coordinates[1] < 7) {
          this.coordinates[1] += 1;
          this.position = this.board.getPosition(this.coordinates);
        }
      }
    }
  }, {
    key: "canFlip",
    value: function canFlip() {
      var _this$coordinates3 = _slicedToArray(this.coordinates, 2),
        currRow = _this$coordinates3[0],
        currCol = _this$coordinates3[1];
      var prevRow = currRow - 1;
      var prevCol = currCol - 1;
      var nextRow = currRow + 1;
      var nextCol = currCol + 1;
      if (this.orientation === "horizontal") {
        if (!this.board.isEmpty([prevRow, currCol]) && !this.board.isEmpty([prevRow, nextCol]) && !this.board.isEmpty([nextRow, currCol]) && !this.board.isEmpty([nextRow, nextCol])) {
          return false;
        } else {
          return true;
        }
      } else if (this.orientation === "vertical") {
        if (!this.board.isEmpty([prevRow, prevCol]) && !this.board.isEmpty([currRow, prevCol]) && !this.board.isEmpty([prevRow, nextCol]) && !this.board.isEmpty([currRow, nextCol])) {
          return false;
        } else {
          return true;
        }
      }
    }
  }, {
    key: "adjustFlip",
    value: function adjustFlip() {
      var _this$coordinates4 = _slicedToArray(this.coordinates, 2),
        currRow = _this$coordinates4[0],
        currCol = _this$coordinates4[1];
      var prevRow = currRow - 1;
      var prevCol = currCol - 1;
      var nextRow = currRow + 1;
      var nextCol = currCol + 1;
      if (this.orientation === "vertical") {
        if (!this.board.isEmpty([prevRow, currCol])) {
          if (!this.board.isEmpty([nextRow, currCol])) {
            if (!this.board.isEmpty([prevRow, nextCol])) {
              this.coordinates = [nextRow, nextCol];
              this.position = this.board.getPosition(this.coordinates);
            } else {
              this.coordinates = [currRow, nextCol];
              this.position = this.board.getPosition(this.coordinates);
            }
          } else {
            this.coordinates = [nextRow, currCol];
            this.position = this.board.getPosition(this.coordinates);
          }
        }
      } else if (this.orientation === "horizontal") {
        if (!this.board.isEmpty([currRow, nextCol])) {
          if (!this.board.isEmpty([currRow, prevCol])) {
            if (!this.board.isEmpty([prevRow, nextCol])) {
              this.coordinates = [prevRow, prevCol];
              this.position = this.board.getPosition(this.coordinates);
            } else {
              this.coordinates = [prevRow, currCol];
              this.position = this.board.getPosition(this.coordinates);
            }
          } else {
            this.coordinates = [currRow, prevCol];
            this.position = this.board.getPosition(this.coordinates);
          }
        }
      }
    }
  }, {
    key: "flipLeft",
    value: function flipLeft() {
      if (this.game.paused) return;
      if (!this.stationary && this.canFlip()) {
        var newRotation = this.rotation - 90;
        this.rotation = newRotation >= 0 ? newRotation : ((this.rotation - 90) % 360 + 360) % 360; // funkiness of % with negs
        this.orientation = this.getOrientation();
        this.adjustFlip();
      }
    }
  }, {
    key: "flipRight",
    value: function flipRight() {
      if (this.game.paused) return;
      if (!this.stationary && this.canFlip()) {
        this.rotation = (this.rotation + 90) % 360;
        this.orientation = this.getOrientation();
        this.adjustFlip();
      }
    }
  }, {
    key: "canDrop",
    value: function canDrop() {
      var _this$coordinates5 = _slicedToArray(this.coordinates, 2),
        currRow = _this$coordinates5[0],
        currCol = _this$coordinates5[1];
      var nextRow = currRow + 1;
      var nextCol = currCol + 1;
      if (this.orientation === "horizontal") {
        if (this.board.isEmpty([nextRow, currCol]) && this.board.isEmpty([nextRow, nextCol])) {
          return true;
        } else {
          return false;
        }
      } else if (this.orientation === "vertical") {
        if (this.board.isEmpty([nextRow, currCol])) {
          return true;
        } else {
          return false;
        }
      }
    }
  }, {
    key: "drop",
    value: function drop() {
      if (this.stationary || this.game.paused || this.game.finished) return;
      if (this.canDrop()) {
        this.coordinates[0] += 1;
        this.position = this.board.getPosition(this.coordinates);
      } else {
        this.freeze();
      }
    }
  }, {
    key: "applyGravity",
    value: function applyGravity() {
      if (this.canDrop()) {
        var _this$coordinates6 = _slicedToArray(this.coordinates, 2),
          currRow = _this$coordinates6[0],
          currCol = _this$coordinates6[1];
        var prevRow = currRow - 1;
        var nextCol = currCol + 1;
        this.coordinates[0] += 1;
        this.position = this.board.getPosition(this.coordinates);
        if (this.orientation === "horizontal") {
          this.board.grid[currRow][currCol] = null;
          this.board.grid[currRow][nextCol] = null;
        } else if (this.orientation === "vertical") {
          this.board.grid[prevRow][currCol] = null;
          this.board.grid[currRow][currCol] = null;
        }
        this.board.recordPill(this);
        return true;
      }
      return false;
    }
  }, {
    key: "speedDrop",
    value: function speedDrop() {
      if (this.stationary || this.game.paused || this.game.finished) return;
      this.drop();
    }
  }, {
    key: "freeze",
    value: function freeze() {
      var _this = this;
      if (this.stationary || this.game.finished) return;
      this.stationary = true;
      this.game.pillFalling = true;
      this.game.fallenPills.push(this);
      if (this.game.currentHandler) this.game.currentHandler.removeListener();
      this.board.recordPill(this);
      this.board.clearFours();

      // console.log(this.board.applyGravity());

      this.board.applyGravity().then(function () {
        _this.board.clearFours(500);
        return _this.board.applyGravity();
      }).then(function () {
        _this.board.clearFours(1000);
        return _this.board.applyGravity();
      }).then(function () {
        if (_this.game.viruses.length === 0) {
          _this.game.finish("won");
        } else {
          _this.game.addPendingGarbage();
        }
        if (!_this.game.finished && !_this.board.boardFull()) {
          _this.game.loadNextPill();
        } else if (!_this.game.finished) {
          _this.game.finish("lost");
        }
      });
    }
  }, {
    key: "deleteFromGame",
    value: function deleteFromGame() {
      var fallenPillsIndex = this.game.fallenPills.indexOf(this);
      var gameObjectsIndex = this.game.gameObjects.indexOf(this);
      this.game.fallenPills.splice(fallenPillsIndex, 1);
      this.game.gameObjects.splice(gameObjectsIndex, 1);
    }

    // methods involved in displaying/drawing the pills
  }, {
    key: "getSprites",
    value: function getSprites() {
      var left, right, top, bottom;
      var c0 = this.c0;
      var c1 = this.c1;
      if (this.rotation === 0) {
        left = COLOR_SPRITES.left[c0];
        right = COLOR_SPRITES.right[c1];
        return {
          left: left,
          right: right
        };
      } else if (this.rotation === 180) {
        left = COLOR_SPRITES.left[c1];
        right = COLOR_SPRITES.right[c0];
        return {
          left: left,
          right: right
        };
      } else if (this.rotation === 90) {
        top = COLOR_SPRITES.top[c0];
        bottom = COLOR_SPRITES.bottom[c1];
        return {
          top: top,
          bottom: bottom
        };
      } else if (this.rotation === 270) {
        top = COLOR_SPRITES.top[c1];
        bottom = COLOR_SPRITES.bottom[c0];
        return {
          top: top,
          bottom: bottom
        };
      }
    }
  }, {
    key: "drawHorizontal",
    value: function drawHorizontal(ctx) {
      var sprites = this.getSprites();
      ctx.drawImage(this.spritesheet, sprites.left[0], sprites.left[1], sprites.left[2], sprites.left[3], this.position.x, this.position.y, this.width, this.height);
      ctx.drawImage(this.spritesheet, sprites.right[0], sprites.right[1], sprites.right[2], sprites.right[3], this.position.x + 25, this.position.y, this.width, this.height);
    }
  }, {
    key: "drawVertical",
    value: function drawVertical(ctx) {
      var sprites = this.getSprites();
      ctx.drawImage(this.spritesheet, sprites.top[0], sprites.top[1], sprites.top[2], sprites.top[3], this.position.x, this.position.y - 22, this.width, this.height);
      ctx.drawImage(this.spritesheet, sprites.bottom[0], sprites.bottom[1], sprites.bottom[2], sprites.bottom[3], this.position.x, this.position.y, this.width, this.height);
    }
  }, {
    key: "drawNextPill",
    value: function drawNextPill(ctx) {
      var sprites = this.getSprites();
      ctx.drawImage(this.spritesheet, sprites.left[0], sprites.left[1], sprites.left[2], sprites.left[3], 27, 2, this.width, this.height);
      ctx.drawImage(this.spritesheet, sprites.right[0], sprites.right[1], sprites.right[2], sprites.right[3], 27 + 25, 2, this.width, this.height);
    }
  }, {
    key: "draw",
    value: function draw(ctx) {
      if (this.orientation === "horizontal") {
        this.drawHorizontal(ctx);
      } else if (this.orientation === "vertical") {
        this.drawVertical(ctx);
      }
    }
  }, {
    key: "update",
    value: function update(timestamp) {
      if (!this.lastDrop) this.lastDrop = timestamp;
      if (!this.stationary) {
        var dropInterval = 1200 - 200 * this.dropSpeed;
        if (timestamp - this.lastDrop > dropInterval) {
          this.drop();
          this.lastDrop = timestamp;
        }
      }
    }
  }]);
}();


/***/ }),

/***/ "./src/soundboard.js":
/*!***************************!*\
  !*** ./src/soundboard.js ***!
  \***************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Soundboard; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var Soundboard = /*#__PURE__*/function () {
  function Soundboard() {
    var _this = this;
    _classCallCheck(this, Soundboard);
    this.themeSRC = './assets/sounds/Dr_Mario_Theme.mp3';
    this.gameSRC = './assets/sounds/Fever_music.mp3';
    this.src = this.themeSRC;
    this.createAudio();
    this.muteButton = document.getElementById('mute-music');
    this.startButton = document.getElementById('start-button');
    this.muteButton.addEventListener('click', function () {
      _this.toggleMute();
      _this.muteButton.classList.toggle('sound-off');
    });
    var startGameMusic = function startGameMusic() {
      _this.audio.src = _this.gameSRC;
    };
    this.startButton.addEventListener('click', startGameMusic);
    this.playMusic();
  }
  return _createClass(Soundboard, [{
    key: "createAudio",
    value: function createAudio() {
      this.audio = document.createElement('audio');
      this.audio.src = this.src;
      this.audio.style.display = "none";
      this.audio.loop = "true";
      document.body.appendChild(this.audio);
    }
  }, {
    key: "playMusic",
    value: function playMusic() {
      var _this2 = this;
      document.addEventListener('click', function () {
        _this2.audio.play();
      });
    }
  }, {
    key: "toggleMute",
    value: function toggleMute() {
      this.audio.muted = !this.audio.muted;
    }
  }]);
}();


/***/ }),

/***/ "./src/virus.js":
/*!**********************!*\
  !*** ./src/virus.js ***!
  \**********************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return Virus; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var VIRUS_SPRITES = {
  red: {
    0: [0, 88, 7, 7],
    1: [0, 96, 7, 7]
  },
  yellow: {
    0: [0, 112, 7, 7],
    1: [0, 120, 7, 7]
  },
  blue: {
    0: [0, 136, 7, 7],
    1: [0, 144, 7, 7]
  },
  none: {
    0: [108, 260, 8, 8]
  }
};
var Virus = /*#__PURE__*/function () {
  function Virus(options) {
    _classCallCheck(this, Virus);
    this.color = options.color;
    this.coordinates = options.coordinates;
    this.spritesheet = options.game.spritesheet;
    this.width = options.game.squareWidth;
    this.height = options.game.squareHeight;
    this.margin = options.game.margin;
    this.board = options.game.board;
    this.game = options.game;
    this.position = this.board.getPosition(this.coordinates);
    this.frame = 0;
    this.lastUpdated = null;
    this.frameLength = 250;
  }
  return _createClass(Virus, [{
    key: "deleteFromGame",
    value: function deleteFromGame() {
      var gameVirusesIndex = this.game.viruses.indexOf(this);
      var gameObjectsIndex = this.game.gameObjects.indexOf(this);
      this.game.viruses.splice(gameVirusesIndex, 1);
      this.game.gameObjects.splice(gameObjectsIndex, 1);
    }
  }, {
    key: "getSprite",
    value: function getSprite() {
      var frame = this.frame;
      switch (this.color) {
        case "red":
          return VIRUS_SPRITES.red[frame];
        case "yellow":
          return VIRUS_SPRITES.yellow[frame];
        case "blue":
          return VIRUS_SPRITES.blue[frame];
        default:
          return VIRUS_SPRITES.none[frame];
      }
    }
  }, {
    key: "update",
    value: function update(timestamp) {
      if (!this.lastUpdated) this.lastUpdated = timestamp;
      if (timestamp - this.lastUpdated > this.frameLength) {
        this.frame = (this.frame + 1) % 2;
        this.lastUpdated = timestamp;
      }
    }
  }, {
    key: "draw",
    value: function draw(ctx) {
      var sprite = this.getSprite();
      ctx.drawImage(this.spritesheet, sprite[0], sprite[1], sprite[2], sprite[3], this.position.x, this.position.y, this.width, this.height);
    }
  }]);
}();


/***/ })

/******/ });
//# sourceMappingURL=bundle.js.map