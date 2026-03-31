const MAX_HEALTH = 250;
const ARENA = {
  width: 1440,
  height: 810,
  groundY: 680,
  gravity: 1800,
};

const WEAPONS = [
  {
    id: "bare-rock",
    name: "Bare Rock",
    tag: "Empty",
    menu: false,
    flavor: "Your noodle slipped away. Now it is just you and your rocky grit.",
    swingText: "No weapon equipped.",
    abilityText: "No ability available.",
  },
  {
    id: "wooden-sword",
    name: "Wooden Sword",
    tag: "Balanced",
    flavor: "A trusty wooden blade with a quick dash for chasing or escaping.",
    swingText: "10 damage if it connects.",
    abilityText: "Dash forward quickly. No damage.",
  },
  {
    id: "master-blade",
    name: "Master Blade",
    tag: "Speed",
    flavor: "A sharper doodle blade with faster slashes and a perfect slice finisher.",
    swingText: "15 damage if it connects.",
    abilityText: "Perfect Slice deals 25 damage with a faster slash.",
  },
  {
    id: "dumpling",
    name: "Dumpling",
    tag: "Burst",
    flavor: "A soft dumpling that turns into a huge boom on contact.",
    swingText: "No swing attack.",
    abilityText: "Throw a dumpling that explodes for 100 damage.",
  },
  {
    id: "shield",
    name: "Throwable Shield",
    tag: "Defense",
    flavor: "Use your swing to block, then launch a slicing throw when ability is ready.",
    swingText: "Blocks enemy attacks instead of swinging.",
    abilityText: "Shield Slice throws the shield for 20 damage.",
  },
  {
    id: "pixel",
    name: "Pixel",
    tag: "Heavy",
    flavor: "A sharp pixel shard that can slash up close or drop a crushing block from above.",
    swingText: "25 damage if it connects.",
    abilityText: "Drop a block on the opponent for 50 damage.",
  },
  {
    id: "spaghetti-noodle",
    name: "Floppy Spaghetti Noodle",
    tag: "Goofy",
    flavor: "A wiggly noodle with a tiny toss and one dramatic swing before it slips away.",
    swingText: "10 damage on hit, then it falls out of your hand.",
    abilityText: "Throw it a short distance for 5 damage.",
  },
];

const WEAPON_BY_ID = Object.fromEntries(WEAPONS.map((weapon) => [weapon.id, weapon]));
const SELECTABLE_WEAPONS = WEAPONS.filter((weapon) => weapon.menu !== false);

function makePlatform(x, y, width, grass, stone) {
  return { x, y, width, height: 20, grass, stone };
}

function clonePlatforms(platforms) {
  return platforms.map((platform) => ({ ...platform }));
}

const STAGES = [
  {
    id: "bubble-bloom-bluffs",
    name: "Bubble Bloom Bluffs",
    sky: ["#82d8ff", "#b9f0ff", "#ffd68a", "#ff8f7a"],
    sparkleColor: "rgba(255, 255, 255, 0.12)",
    sparkleSeed: 0.5,
    sparkleCount: 18,
    orb: {
      mode: "sun",
      x: 180,
      y: 118,
      radius: 54,
      fill: "rgba(255, 236, 148, 0.92)",
      outline: "rgba(150, 93, 43, 0.42)",
      rayColor: "rgba(255, 190, 84, 0.75)",
      rayCount: 10,
      rayInner: 72,
      rayOuter: 102,
    },
    clouds: [
      { x: 340, y: 118, scale: 1.2, fill: "rgba(255, 219, 244, 0.94)" },
      { x: 640, y: 92, scale: 0.95, fill: "rgba(255, 245, 205, 0.96)" },
      { x: 946, y: 132, scale: 1.15, fill: "rgba(225, 238, 255, 0.94)" },
      { x: 1120, y: 84, scale: 0.82, fill: "rgba(255, 210, 228, 0.92)" },
    ],
    bands: [
      { baseY: 404, amplitude: 42, wave: 0.0105, seed: 0.4, fill: "#8ac9de", stroke: "rgba(79, 93, 115, 0.4)", highlight: "rgba(255, 255, 255, 0.16)" },
      { baseY: 458, amplitude: 36, wave: 0.013, seed: 1.2, fill: "#7fd0a0", stroke: "rgba(86, 105, 86, 0.36)", highlight: "rgba(255, 255, 255, 0.12)" },
      { baseY: 500, amplitude: 56, wave: 0.017, seed: 2.1, fill: "#d77c74", stroke: "rgba(140, 82, 76, 0.32)", highlight: "rgba(255, 224, 198, 0.12)" },
      { baseY: 556, amplitude: 22, wave: 0.012, seed: 0.8, fill: "#f1bf6f", stroke: "rgba(125, 78, 45, 0.24)", highlight: "rgba(255, 240, 198, 0.16)" },
    ],
    groundLines: { y: 610, color: "rgba(125, 78, 45, 0.34)", spacing: 84, wave: 0.018, amplitude: 8 },
    groundPuffs: { y: 586, color: "rgba(255, 255, 255, 0.12)", spacing: 140, wave: 0.03, amplitude: 8 },
    stalks: { baseY: 640, topY: 592, spacing: 154, color: "rgba(104, 68, 48, 0.45)" },
    crystals: [
      { x: 118, y: 560, scale: 1.2, fillA: "#81e7ff", fillB: "#58b8ff" },
      { x: 1034, y: 552, scale: 1.05, fillA: "#ffb7ec", fillB: "#ff88b8" },
      { x: 1160, y: 580, scale: 0.82, fillA: "#b6f9a7", fillB: "#78d86d" },
    ],
    flowers: [
      { x: 244, y: 606, scale: 0.9, petal: "#ff97c4", center: "#ffe07c" },
      { x: 296, y: 624, scale: 0.72, petal: "#a9a0ff", center: "#ffe07c" },
      { x: 944, y: 612, scale: 0.84, petal: "#ffb26b", center: "#fff0a2" },
      { x: 1002, y: 626, scale: 0.7, petal: "#ff8ea7", center: "#fff0a2" },
    ],
    platforms: [
      makePlatform(240, 610, 240, "#8ad87d", "#6b6aa1"),
      makePlatform(510, 525, 210, "#ffd76a", "#7f76c7"),
      makePlatform(760, 440, 190, "#7ee7e5", "#678fc0"),
      makePlatform(1020, 355, 180, "#ff95b7", "#8f6da3"),
      makePlatform(1240, 470, 210, "#b7f07b", "#6a8f5e"),
      makePlatform(960, 575, 230, "#ffcb72", "#8e78c9"),
    ],
  },
  {
    id: "tangerine-tumble-canyon",
    name: "Tangerine Tumble Canyon",
    sky: ["#7de3ff", "#ffdca2", "#ffb07b", "#ff7388"],
    sparkleColor: "rgba(255, 247, 212, 0.14)",
    sparkleSeed: 1.8,
    sparkleCount: 20,
    orb: {
      mode: "sun",
      x: 1180,
      y: 104,
      radius: 60,
      fill: "rgba(255, 203, 114, 0.94)",
      outline: "rgba(156, 84, 48, 0.44)",
      rayColor: "rgba(255, 171, 86, 0.76)",
      rayCount: 12,
      rayInner: 78,
      rayOuter: 114,
    },
    clouds: [
      { x: 214, y: 104, scale: 0.96, fill: "rgba(255, 248, 220, 0.94)" },
      { x: 484, y: 146, scale: 1.18, fill: "rgba(255, 221, 230, 0.9)" },
      { x: 832, y: 86, scale: 0.9, fill: "rgba(220, 242, 255, 0.9)" },
      { x: 1018, y: 154, scale: 1.08, fill: "rgba(255, 240, 196, 0.94)" },
    ],
    bands: [
      { baseY: 394, amplitude: 38, wave: 0.0115, seed: 1.4, fill: "#86cbdf", stroke: "rgba(70, 93, 112, 0.38)", highlight: "rgba(255, 255, 255, 0.14)" },
      { baseY: 450, amplitude: 42, wave: 0.0145, seed: 2.2, fill: "#8ed3ba", stroke: "rgba(78, 110, 96, 0.34)", highlight: "rgba(255, 255, 255, 0.12)" },
      { baseY: 510, amplitude: 64, wave: 0.018, seed: 0.7, fill: "#c27ca2", stroke: "rgba(105, 71, 96, 0.32)", highlight: "rgba(255, 224, 226, 0.12)" },
      { baseY: 568, amplitude: 24, wave: 0.013, seed: 1.1, fill: "#efc166", stroke: "rgba(132, 86, 52, 0.24)", highlight: "rgba(255, 242, 198, 0.16)" },
    ],
    groundLines: { y: 616, color: "rgba(129, 76, 42, 0.36)", spacing: 86, wave: 0.02, amplitude: 10 },
    groundPuffs: { y: 592, color: "rgba(255, 245, 216, 0.1)", spacing: 132, wave: 0.028, amplitude: 10 },
    stalks: { baseY: 646, topY: 598, spacing: 146, color: "rgba(110, 70, 50, 0.44)" },
    crystals: [
      { x: 162, y: 574, scale: 0.95, fillA: "#8ef3ff", fillB: "#4db6e8" },
      { x: 894, y: 560, scale: 1.1, fillA: "#ffc4d7", fillB: "#ff8c9f" },
      { x: 1118, y: 588, scale: 0.78, fillA: "#ffd98f", fillB: "#ffab52" },
    ],
    flowers: [
      { x: 280, y: 620, scale: 0.82, petal: "#ff9b8d", center: "#fff0a2" },
      { x: 340, y: 634, scale: 0.68, petal: "#8eb7ff", center: "#ffe58b" },
      { x: 1028, y: 616, scale: 0.88, petal: "#ff7fa6", center: "#fff0a2" },
      { x: 1086, y: 630, scale: 0.74, petal: "#ffd474", center: "#fff0a2" },
    ],
    platforms: [
      makePlatform(220, 600, 220, "#ffd66f", "#6f7dbf"),
      makePlatform(460, 510, 200, "#ff9db1", "#8e679b"),
      makePlatform(720, 430, 200, "#8ff2e8", "#548eb0"),
      makePlatform(965, 350, 180, "#ffc87d", "#90725e"),
      makePlatform(1170, 270, 160, "#ffb2d9", "#7e6ac0"),
      makePlatform(1220, 470, 190, "#9cf18b", "#6b8d64"),
    ],
  },
  {
    id: "minty-meteor-meadow",
    name: "Minty Meteor Meadow",
    sky: ["#93efe4", "#d2fff4", "#ffe8a3", "#ffaf8a"],
    sparkleColor: "rgba(244, 255, 246, 0.14)",
    sparkleSeed: 2.7,
    sparkleCount: 22,
    orb: {
      mode: "sun",
      x: 314,
      y: 96,
      radius: 52,
      fill: "rgba(255, 240, 163, 0.94)",
      outline: "rgba(112, 109, 66, 0.36)",
      rayColor: "rgba(255, 226, 114, 0.74)",
      rayCount: 11,
      rayInner: 70,
      rayOuter: 100,
    },
    clouds: [
      { x: 170, y: 156, scale: 0.88, fill: "rgba(252, 255, 240, 0.92)" },
      { x: 540, y: 104, scale: 1.1, fill: "rgba(234, 230, 255, 0.9)" },
      { x: 904, y: 122, scale: 1.22, fill: "rgba(252, 235, 248, 0.92)" },
      { x: 1174, y: 92, scale: 0.84, fill: "rgba(225, 247, 255, 0.92)" },
    ],
    bands: [
      { baseY: 400, amplitude: 40, wave: 0.012, seed: 0.9, fill: "#98d9d9", stroke: "rgba(79, 103, 110, 0.38)", highlight: "rgba(255, 255, 255, 0.14)" },
      { baseY: 462, amplitude: 48, wave: 0.015, seed: 1.8, fill: "#91d68b", stroke: "rgba(86, 119, 82, 0.34)", highlight: "rgba(238, 255, 214, 0.12)" },
      { baseY: 522, amplitude: 60, wave: 0.0185, seed: 2.6, fill: "#d89ab4", stroke: "rgba(124, 83, 103, 0.3)", highlight: "rgba(255, 227, 240, 0.12)" },
      { baseY: 572, amplitude: 26, wave: 0.0125, seed: 1.4, fill: "#f4cb77", stroke: "rgba(138, 92, 48, 0.22)", highlight: "rgba(255, 248, 212, 0.16)" },
    ],
    groundLines: { y: 620, color: "rgba(110, 92, 52, 0.34)", spacing: 82, wave: 0.016, amplitude: 9 },
    groundPuffs: { y: 590, color: "rgba(255, 255, 255, 0.1)", spacing: 138, wave: 0.032, amplitude: 7 },
    stalks: { baseY: 644, topY: 596, spacing: 150, color: "rgba(96, 76, 46, 0.42)" },
    crystals: [
      { x: 144, y: 582, scale: 0.92, fillA: "#a6ffea", fillB: "#4fcfb1" },
      { x: 990, y: 560, scale: 1.08, fillA: "#d9c9ff", fillB: "#9f90ff" },
      { x: 1176, y: 590, scale: 0.86, fillA: "#ffcfb0", fillB: "#ff9f79" },
    ],
    flowers: [
      { x: 236, y: 618, scale: 0.84, petal: "#ffa3cf", center: "#fff0a2" },
      { x: 300, y: 634, scale: 0.74, petal: "#8ff4e0", center: "#fff0a2" },
      { x: 924, y: 616, scale: 0.88, petal: "#ffcf6f", center: "#fff6b2" },
      { x: 982, y: 632, scale: 0.7, petal: "#a8a2ff", center: "#fff6b2" },
    ],
    platforms: [
      makePlatform(260, 590, 220, "#9bf09a", "#6c92a0"),
      makePlatform(520, 520, 210, "#ffe27d", "#8079c2"),
      makePlatform(780, 430, 200, "#8eeaf3", "#588fc5"),
      makePlatform(560, 350, 180, "#ffb7dd", "#8a72a5"),
      makePlatform(920, 290, 170, "#c2f67b", "#698f5b"),
      makePlatform(1160, 390, 210, "#ffca78", "#8f7b69"),
    ],
  },
  {
    id: "candy-comet-cliffs",
    name: "Candy Comet Cliffs",
    sky: ["#6986ff", "#a78cff", "#ff93cf", "#ffb878"],
    sparkleColor: "rgba(255, 245, 214, 0.24)",
    sparkleSeed: 4.1,
    sparkleCount: 26,
    orb: {
      mode: "moon",
      x: 1098,
      y: 110,
      radius: 56,
      fill: "rgba(255, 244, 196, 0.92)",
      outline: "rgba(118, 103, 76, 0.34)",
      ringColor: "rgba(255, 228, 180, 0.34)",
    },
    clouds: [
      { x: 208, y: 126, scale: 0.86, fill: "rgba(232, 220, 255, 0.82)" },
      { x: 474, y: 82, scale: 1.04, fill: "rgba(255, 220, 244, 0.82)" },
      { x: 786, y: 150, scale: 1.16, fill: "rgba(217, 231, 255, 0.82)" },
      { x: 970, y: 78, scale: 0.78, fill: "rgba(255, 248, 222, 0.8)" },
    ],
    bands: [
      { baseY: 408, amplitude: 44, wave: 0.011, seed: 2.1, fill: "#6fa0df", stroke: "rgba(62, 76, 126, 0.36)", highlight: "rgba(230, 236, 255, 0.12)" },
      { baseY: 470, amplitude: 42, wave: 0.015, seed: 3.2, fill: "#9c8dd9", stroke: "rgba(81, 69, 116, 0.34)", highlight: "rgba(244, 231, 255, 0.12)" },
      { baseY: 526, amplitude: 62, wave: 0.019, seed: 4.3, fill: "#cf7fa5", stroke: "rgba(101, 59, 88, 0.32)", highlight: "rgba(255, 224, 238, 0.12)" },
      { baseY: 576, amplitude: 28, wave: 0.013, seed: 1.6, fill: "#eeae68", stroke: "rgba(118, 74, 42, 0.24)", highlight: "rgba(255, 239, 204, 0.14)" },
    ],
    groundLines: { y: 622, color: "rgba(103, 68, 84, 0.36)", spacing: 88, wave: 0.019, amplitude: 10 },
    groundPuffs: { y: 596, color: "rgba(255, 238, 224, 0.12)", spacing: 130, wave: 0.026, amplitude: 10 },
    stalks: { baseY: 646, topY: 600, spacing: 148, color: "rgba(92, 62, 74, 0.44)" },
    crystals: [
      { x: 126, y: 586, scale: 0.94, fillA: "#a7b8ff", fillB: "#7287ff" },
      { x: 884, y: 566, scale: 1.14, fillA: "#ffb6de", fillB: "#ff86b4" },
      { x: 1130, y: 592, scale: 0.84, fillA: "#ffe0a4", fillB: "#ffb66b" },
    ],
    flowers: [
      { x: 252, y: 620, scale: 0.86, petal: "#ff9fcf", center: "#fff0a2" },
      { x: 316, y: 636, scale: 0.72, petal: "#8bb3ff", center: "#fff0a2" },
      { x: 958, y: 618, scale: 0.82, petal: "#ffc37f", center: "#fff0a2" },
      { x: 1016, y: 634, scale: 0.7, petal: "#c2a1ff", center: "#fff0a2" },
    ],
    platforms: [
      makePlatform(200, 620, 240, "#a6f08e", "#6b74b2"),
      makePlatform(430, 530, 200, "#ffd574", "#8d6cc0"),
      makePlatform(690, 450, 190, "#8be9f6", "#5e8abf"),
      makePlatform(960, 370, 180, "#ff9cc4", "#8d679e"),
      makePlatform(1210, 290, 160, "#ffe689", "#8f7658"),
      makePlatform(940, 560, 210, "#b9f17d", "#6c8a63"),
    ],
  },
  {
    id: "lemon-lagoon-ledges",
    name: "Lemon Lagoon Ledges",
    sky: ["#79e1ff", "#bcfbff", "#fff1ae", "#ffa96f"],
    sparkleColor: "rgba(255, 255, 255, 0.14)",
    sparkleSeed: 5.2,
    sparkleCount: 19,
    orb: {
      mode: "sun",
      x: 980,
      y: 132,
      radius: 58,
      fill: "rgba(255, 242, 132, 0.94)",
      outline: "rgba(144, 106, 54, 0.38)",
      rayColor: "rgba(255, 220, 88, 0.72)",
      rayCount: 10,
      rayInner: 74,
      rayOuter: 106,
    },
    clouds: [
      { x: 250, y: 96, scale: 1.02, fill: "rgba(235, 246, 255, 0.94)" },
      { x: 518, y: 142, scale: 1.18, fill: "rgba(255, 240, 215, 0.92)" },
      { x: 844, y: 88, scale: 0.84, fill: "rgba(255, 220, 241, 0.9)" },
      { x: 1170, y: 154, scale: 1.06, fill: "rgba(237, 255, 226, 0.92)" },
    ],
    bands: [
      { baseY: 398, amplitude: 36, wave: 0.0108, seed: 1.3, fill: "#7dcbe7", stroke: "rgba(69, 102, 120, 0.36)", highlight: "rgba(255, 255, 255, 0.14)" },
      { baseY: 458, amplitude: 44, wave: 0.014, seed: 0.5, fill: "#6ed4c1", stroke: "rgba(61, 112, 100, 0.34)", highlight: "rgba(228, 255, 247, 0.12)" },
      { baseY: 514, amplitude: 58, wave: 0.018, seed: 2.7, fill: "#e79a7b", stroke: "rgba(128, 83, 63, 0.3)", highlight: "rgba(255, 233, 214, 0.12)" },
      { baseY: 570, amplitude: 24, wave: 0.0125, seed: 3.4, fill: "#efd77c", stroke: "rgba(131, 97, 45, 0.22)", highlight: "rgba(255, 247, 212, 0.16)" },
    ],
    groundLines: { y: 618, color: "rgba(103, 93, 46, 0.34)", spacing: 86, wave: 0.017, amplitude: 8 },
    groundPuffs: { y: 592, color: "rgba(255, 255, 255, 0.12)", spacing: 136, wave: 0.03, amplitude: 8 },
    stalks: { baseY: 642, topY: 594, spacing: 152, color: "rgba(96, 81, 44, 0.42)" },
    crystals: [
      { x: 170, y: 572, scale: 1.02, fillA: "#89f7ff", fillB: "#4cbcc4" },
      { x: 958, y: 560, scale: 1.08, fillA: "#ffd0b2", fillB: "#ff9e78" },
      { x: 1138, y: 588, scale: 0.82, fillA: "#d0ffb8", fillB: "#8fe072" },
    ],
    flowers: [
      { x: 262, y: 616, scale: 0.84, petal: "#ffb46d", center: "#fff2a2" },
      { x: 324, y: 632, scale: 0.72, petal: "#96e7ff", center: "#fff2a2" },
      { x: 1008, y: 620, scale: 0.84, petal: "#ff95b0", center: "#fff2a2" },
      { x: 1062, y: 634, scale: 0.7, petal: "#c6f38d", center: "#fff2a2" },
    ],
    platforms: [
      makePlatform(300, 620, 250, "#ffe27c", "#6a8ab5"),
      makePlatform(560, 530, 210, "#8ff3e7", "#5f86a5"),
      makePlatform(820, 440, 200, "#ffca80", "#8f775d"),
      makePlatform(620, 350, 170, "#b8f382", "#708f61"),
      makePlatform(1080, 360, 180, "#ffabcc", "#8a72b0"),
      makePlatform(1240, 460, 190, "#9be8ff", "#6790c5"),
    ],
  },
];

const elements = {
  menuScreen: document.getElementById("menuScreen"),
  weaponsScreen: document.getElementById("weaponsScreen"),
  battleScreen: document.getElementById("battleScreen"),
  playButton: document.getElementById("playButton"),
  openWeaponsButton: document.getElementById("openWeaponsButton"),
  backToMenuButton: document.getElementById("backToMenuButton"),
  weaponGrid: document.getElementById("weaponGrid"),
  selectedWeaponName: document.getElementById("selectedWeaponName"),
  selectedWeaponSummary: document.getElementById("selectedWeaponSummary"),
  weaponDetailName: document.getElementById("weaponDetailName"),
  weaponDetailFlavor: document.getElementById("weaponDetailFlavor"),
  weaponDetailSwing: document.getElementById("weaponDetailSwing"),
  weaponDetailAbility: document.getElementById("weaponDetailAbility"),
  playerWeaponLabel: document.getElementById("playerWeaponLabel"),
  enemyWeaponLabel: document.getElementById("enemyWeaponLabel"),
  playerHealthFill: document.getElementById("playerHealthFill"),
  enemyHealthFill: document.getElementById("enemyHealthFill"),
  playerHealthText: document.getElementById("playerHealthText"),
  enemyHealthText: document.getElementById("enemyHealthText"),
  matchStatus: document.getElementById("matchStatus"),
  matchDetail: document.getElementById("matchDetail"),
  combatCaption: document.getElementById("combatCaption"),
  roundPrompt: document.getElementById("roundPrompt"),
  swingButton: document.getElementById("swingButton"),
  abilityButton: document.getElementById("abilityButton"),
  jumpButton: document.getElementById("jumpButton"),
  swingCooldownText: document.getElementById("swingCooldownText"),
  abilityCooldownText: document.getElementById("abilityCooldownText"),
  resultOverlay: document.getElementById("resultOverlay"),
  resultTitle: document.getElementById("resultTitle"),
  resultText: document.getElementById("resultText"),
  rematchButton: document.getElementById("rematchButton"),
  returnToMenuButton: document.getElementById("returnToMenuButton"),
  joystickPad: document.getElementById("joystickPad"),
  joystickThumb: document.getElementById("joystickThumb"),
  canvas: document.getElementById("gameCanvas"),
};

const ctx = elements.canvas.getContext("2d");

const audioState = {
  context: null,
  masterGain: null,
  musicGain: null,
  noiseBuffer: null,
  musicTimer: null,
  currentTrack: null,
  nextNoteTime: 0,
  stepIndex: 0,
};

const MUSIC_TRACKS = {
  menu: {
    tempo: 124,
    steps: 16,
    lead: [76, 79, 83, 79, 74, 79, 81, 79, 72, 76, 79, 76, 71, 74, 76, 79],
    bass: [48, null, 55, null, 45, null, 52, null, 43, null, 50, null, 45, null, 52, null],
    harmony: [64, null, 67, null, 62, null, 65, null, 60, null, 64, null, 59, null, 62, null],
    drums: ["kick", null, "hat", "hat", "snare", null, "hat", "hat", "kick", null, "hat", "hat", "snare", null, "hat", "hat"],
  },
  battle: {
    tempo: 156,
    steps: 16,
    lead: [72, 72, 75, 79, 82, 79, 75, 72, 70, 70, 74, 77, 79, 77, 74, 70],
    bass: [40, 40, null, 40, 43, 43, null, 43, 38, 38, null, 38, 41, 41, null, 41],
    harmony: [55, null, 58, null, 60, null, 58, null, 53, null, 57, null, 58, null, 57, null],
    drums: ["kick", "hat", "hat", "snare", "kick", "hat", "hat", "snare", "kick", "hat", "hat", "snare", "kick", "hat", "hat", "snare"],
  },
};

const input = {
  left: false,
  right: false,
  jumpQueued: false,
  swingQueued: false,
  abilityQueued: false,
  joystickX: 0,
  joystickPointerId: null,
};

let selectedWeaponId = "wooden-sword";
let battle = null;
let activeScreen = "menu";
let lastFrameTime = 0;
let lastStageId = null;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function chooseStage() {
  const pool = lastStageId && STAGES.length > 1
    ? STAGES.filter((stage) => stage.id !== lastStageId)
    : STAGES;
  const stage = randomItem(pool);
  lastStageId = stage.id;
  return stage;
}

function formatCooldown(value) {
  if (value <= 0) {
    return "Ready";
  }

  return `${value.toFixed(1)}s`;
}

function easeOutCubic(value) {
  return 1 - (1 - value) ** 3;
}

function easeInOutCubic(value) {
  return value < 0.5
    ? 4 * value ** 3
    : 1 - ((-2 * value + 2) ** 3) / 2;
}

function getAudioContext() {
  if (audioState.context || (!window.AudioContext && !window.webkitAudioContext)) {
    return audioState.context;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const context = new AudioCtx();
  const masterGain = context.createGain();
  masterGain.gain.value = 0.12;
  masterGain.connect(context.destination);
  const musicGain = context.createGain();
  musicGain.gain.value = 0.34;
  musicGain.connect(masterGain);

  audioState.context = context;
  audioState.masterGain = masterGain;
  audioState.musicGain = musicGain;
  return context;
}

function getNoiseBuffer(context) {
  if (audioState.noiseBuffer) {
    return audioState.noiseBuffer;
  }

  const buffer = context.createBuffer(1, context.sampleRate * 0.35, context.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < channel.length; i += 1) {
    channel[i] = (Math.random() * 2 - 1) * (1 - i / channel.length);
  }

  audioState.noiseBuffer = buffer;
  return buffer;
}

function unlockAudio() {
  const context = getAudioContext();
  if (context && context.state === "suspended") {
    context.resume();
  }
  syncMusicForScreen();
}

function midiToFrequency(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function scheduleMusicNote(startTime, midi, duration, config = {}) {
  const context = getAudioContext();
  if (!context || context.state !== "running" || midi == null) {
    return;
  }

  const oscillator = context.createOscillator();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  const frequency = midiToFrequency(midi);

  oscillator.type = config.type ?? "square";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  if (config.vibrato) {
    oscillator.frequency.linearRampToValueAtTime(frequency * 1.01, startTime + duration * 0.35);
    oscillator.frequency.linearRampToValueAtTime(frequency * 0.995, startTime + duration * 0.8);
  }

  filter.type = config.filterType ?? "lowpass";
  filter.frequency.setValueAtTime(config.filterFrequency ?? 1800, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(config.gain ?? 0.05, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(audioState.musicGain);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.03);
}

function scheduleMusicDrum(startTime, kind) {
  const context = getAudioContext();
  if (!context || context.state !== "running" || !kind) {
    return;
  }

  if (kind === "kick") {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(120, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(42, startTime + 0.12);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.08, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.15);
    oscillator.connect(gain);
    gain.connect(audioState.musicGain);
    oscillator.start(startTime);
    oscillator.stop(startTime + 0.16);
    return;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = getNoiseBuffer(context);
  filter.type = kind === "snare" ? "bandpass" : "highpass";
  filter.frequency.setValueAtTime(kind === "snare" ? 1200 : 3200, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(kind === "snare" ? 0.05 : 0.025, startTime + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + (kind === "snare" ? 0.12 : 0.05));
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioState.musicGain);
  source.start(startTime);
  source.stop(startTime + (kind === "snare" ? 0.14 : 0.07));
}

function scheduleMusicStep(track, startTime, stepIndex) {
  const stepDuration = 60 / track.tempo / 4;
  const leadNote = track.lead[stepIndex % track.steps];
  const bassNote = track.bass[stepIndex % track.steps];
  const harmonyNote = track.harmony[stepIndex % track.steps];
  const drumHit = track.drums[stepIndex % track.steps];

  scheduleMusicNote(startTime, leadNote, stepDuration * 0.92, {
    type: "square",
    gain: 0.045,
    filterFrequency: 2100,
    vibrato: true,
  });
  scheduleMusicNote(startTime, harmonyNote, stepDuration * 0.88, {
    type: "triangle",
    gain: 0.022,
    filterFrequency: 1500,
  });
  scheduleMusicNote(startTime, bassNote, stepDuration * 0.95, {
    type: "square",
    gain: 0.032,
    filterFrequency: 900,
  });
  scheduleMusicDrum(startTime, drumHit);
}

function stopMusicScheduler() {
  if (audioState.musicTimer) {
    clearInterval(audioState.musicTimer);
    audioState.musicTimer = null;
  }
}

function musicSchedulerTick() {
  const context = getAudioContext();
  const track = audioState.currentTrack ? MUSIC_TRACKS[audioState.currentTrack] : null;
  if (!context || context.state !== "running" || !track) {
    return;
  }

  const stepDuration = 60 / track.tempo / 4;
  while (audioState.nextNoteTime < context.currentTime + 0.18) {
    scheduleMusicStep(track, audioState.nextNoteTime, audioState.stepIndex);
    audioState.nextNoteTime += stepDuration;
    audioState.stepIndex = (audioState.stepIndex + 1) % track.steps;
  }
}

function setMusicTrack(name) {
  if (audioState.currentTrack === name) {
    return;
  }

  audioState.currentTrack = name;
  audioState.stepIndex = 0;
  const context = getAudioContext();
  if (!context || !name) {
    stopMusicScheduler();
    return;
  }

  audioState.nextNoteTime = context.currentTime + 0.03;
  if (!audioState.musicTimer) {
    audioState.musicTimer = setInterval(musicSchedulerTick, 60);
  }
}

function syncMusicForScreen() {
  const context = getAudioContext();
  if (!context || context.state !== "running") {
    return;
  }

  const trackName = activeScreen === "battle" ? "battle" : "menu";
  setMusicTrack(trackName);
}

function playTone(config) {
  const context = getAudioContext();
  if (!context || context.state !== "running") {
    return;
  }

  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  oscillator.type = config.type ?? "triangle";
  oscillator.frequency.setValueAtTime(config.startFrequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(config.endFrequency ?? config.startFrequency, now + config.duration);

  filter.type = config.filterType ?? "lowpass";
  filter.frequency.setValueAtTime(config.filterFrequency ?? 2200, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(config.gain ?? 0.18, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + config.duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(audioState.masterGain);

  oscillator.start(now);
  oscillator.stop(now + config.duration + 0.02);
}

function playNoise(config) {
  const context = getAudioContext();
  if (!context || context.state !== "running") {
    return;
  }

  const now = context.currentTime;
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();

  source.buffer = getNoiseBuffer(context);
  filter.type = config.filterType ?? "bandpass";
  filter.frequency.setValueAtTime(config.filterFrequency ?? 850, now);
  filter.Q.value = config.q ?? 0.7;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(config.gain ?? 0.12, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + config.duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioState.masterGain);

  source.start(now);
  source.stop(now + config.duration + 0.02);
}

function playSound(name) {
  unlockAudio();

  switch (name) {
    case "menu-move":
      playTone({ type: "triangle", startFrequency: 560, endFrequency: 720, duration: 0.08, gain: 0.1, filterFrequency: 1800 });
      break;
    case "menu-confirm":
      playTone({ type: "triangle", startFrequency: 420, endFrequency: 860, duration: 0.16, gain: 0.12, filterFrequency: 2200 });
      playTone({ type: "sine", startFrequency: 820, endFrequency: 620, duration: 0.18, gain: 0.07, filterFrequency: 1600 });
      break;
    case "jump":
      playTone({ type: "square", startFrequency: 260, endFrequency: 520, duration: 0.12, gain: 0.08, filterFrequency: 1400 });
      playNoise({ duration: 0.06, gain: 0.03, filterFrequency: 1200 });
      break;
    case "swing":
      playNoise({ duration: 0.12, gain: 0.06, filterFrequency: 980, q: 1.2 });
      playTone({ type: "sawtooth", startFrequency: 430, endFrequency: 190, duration: 0.09, gain: 0.05, filterFrequency: 1500 });
      break;
    case "ability":
      playTone({ type: "sawtooth", startFrequency: 220, endFrequency: 660, duration: 0.18, gain: 0.08, filterFrequency: 2000 });
      playTone({ type: "triangle", startFrequency: 700, endFrequency: 420, duration: 0.2, gain: 0.06, filterFrequency: 2400 });
      break;
    default:
      break;
  }
}

function createFighter(role, x, weaponId, tint) {
  return {
    role,
    weaponId,
    x,
    y: ARENA.groundY,
    vx: 0,
    vy: 0,
    width: 88,
    height: 134,
    moveAxis: 0,
    facing: role === "player" ? 1 : -1,
    health: MAX_HEALTH,
    onGround: true,
    dead: false,
    deathAt: null,
    hitFlash: 0,
    attackState: null,
    blockUntil: 0,
    lastSwingAt: -100,
    lastAbilityAt: -100,
    dashUntil: 0,
    knockbackVx: 0,
    knockbackUntil: 0,
    aiThinkAt: 0,
    tint,
  };
}

function createBattle() {
  const aiWeapon = randomItem(SELECTABLE_WEAPONS).id;
  const stage = chooseStage();
  const player = createFighter("player", 320, selectedWeaponId, {
    body: "#d4c1aa",
    outline: "#665548",
    limb: "#4d3528",
    blush: "#ec927d",
  });
  const enemy = createFighter("enemy", 1120, aiWeapon, {
    body: "#9ab0c2",
    outline: "#425362",
    limb: "#22313f",
    blush: "#ff998b",
  });

  return {
    time: 0,
    player,
    enemy,
    stage,
    platforms: clonePlatforms(stage.platforms),
    projectiles: [],
    effects: [],
    floatingTexts: [],
    over: false,
    winner: null,
    resultAt: Infinity,
    resultShown: false,
    introTimer: 1.8,
  };
}

function getWeapon(fighter) {
  return WEAPON_BY_ID[fighter.weaponId] ?? WEAPON_BY_ID["bare-rock"];
}

function showScreen(name) {
  activeScreen = name;
  elements.menuScreen.classList.toggle("hidden", name !== "menu");
  elements.weaponsScreen.classList.toggle("hidden", name !== "weapons");
  elements.battleScreen.classList.toggle("hidden", name !== "battle");
  syncMusicForScreen();
}

function updateMenuSelection() {
  const weapon = WEAPON_BY_ID[selectedWeaponId];
  elements.selectedWeaponName.textContent = weapon.name;
  elements.selectedWeaponSummary.textContent = weapon.flavor;
  elements.weaponDetailName.textContent = weapon.name;
  elements.weaponDetailFlavor.textContent = weapon.flavor;
  elements.weaponDetailSwing.textContent = weapon.swingText;
  elements.weaponDetailAbility.textContent = weapon.abilityText;

  document.querySelectorAll(".weapon-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.weaponId === selectedWeaponId);
  });
}

function renderWeaponCards() {
  const renderWeaponIcon = (weaponId) => {
    switch (weaponId) {
      case "wooden-sword":
        return `
          <div class="weapon-card__icon weapon-card__icon--wooden-sword" aria-hidden="true">
            <span class="weapon-card__art-group weapon-card__art-group--wooden-sword">
              <span class="icon-sword-outline"></span>
              <span class="icon-sword-blade"></span>
              <span class="icon-sword-guard"></span>
              <span class="icon-sword-hilt"></span>
              <span class="icon-sword-wrap"></span>
              <span class="icon-sword-pommel"></span>
            </span>
          </div>
        `;
      case "master-blade":
        return `
          <div class="weapon-card__icon weapon-card__icon--master-blade" aria-hidden="true">
            <span class="weapon-card__art-group weapon-card__art-group--master-blade">
              <span class="icon-sword-outline"></span>
              <span class="icon-sword-blade"></span>
              <span class="icon-sword-guard"></span>
              <span class="icon-sword-hilt"></span>
              <span class="icon-sword-wrap"></span>
              <span class="icon-sword-pommel"></span>
              <span class="icon-sword-gem"></span>
            </span>
          </div>
        `;
      case "dumpling":
        return `
          <div class="weapon-card__icon weapon-card__icon--dumpling" aria-hidden="true">
            <span class="weapon-card__art-group weapon-card__art-group--dumpling">
              <svg class="weapon-card__svg-icon weapon-card__svg-icon--gyoza" viewBox="0 0 100 64" aria-hidden="true">
                <path class="svg-gyoza-shadow" d="M15 40 C 24 52, 76 52, 85 40 C 75 51, 25 51, 15 40 Z" />
                <path class="svg-gyoza-body" d="M15 39 C 18 27, 28 17, 42 12 C 47 10, 53 10, 58 12 C 72 17, 82 27, 85 39 C 72 50, 28 50, 15 39 Z" />
                <path class="svg-gyoza-ridge" d="M18 38 C 29 24, 71 24, 82 38" />
                <path class="svg-gyoza-pleat" d="M29 23 C 31 28, 32 33, 31 38" />
                <path class="svg-gyoza-pleat" d="M38 19 C 40 25, 41 31, 40 37" />
                <path class="svg-gyoza-pleat" d="M50 17 C 51 24, 51 30, 50 37" />
                <path class="svg-gyoza-pleat" d="M62 19 C 61 25, 60 31, 60 37" />
                <path class="svg-gyoza-pleat" d="M71 23 C 69 28, 68 33, 69 38" />
                <path class="svg-gyoza-highlight" d="M30 18 C 42 10, 57 10, 70 18" />
              </svg>
              <span class="icon-dumpling-steam icon-dumpling-steam--one"></span>
              <span class="icon-dumpling-steam icon-dumpling-steam--two"></span>
            </span>
          </div>
        `;
      case "shield":
        return `
          <div class="weapon-card__icon weapon-card__icon--shield" aria-hidden="true">
            <span class="weapon-card__art-group weapon-card__art-group--shield">
              <svg class="weapon-card__svg-icon weapon-card__svg-icon--heater" viewBox="0 0 100 84" aria-hidden="true">
                <path class="svg-heater-shadow" d="M50 8 C 69 8, 83 18, 83 34 C 83 51, 70 65, 50 79 C 30 65, 17 51, 17 34 C 17 18, 31 8, 50 8 Z" />
                <path class="svg-heater-body" d="M50 10 C 67 10, 80 19, 80 34 C 80 49, 68 61, 50 74 C 32 61, 20 49, 20 34 C 20 19, 33 10, 50 10 Z" />
                <path class="svg-heater-inner" d="M50 18 C 62 18, 71 24, 71 35 C 71 46, 63 55, 50 65 C 37 55, 29 46, 29 35 C 29 24, 38 18, 50 18 Z" />
                <path class="svg-heater-stripe" d="M50 19 C 57 25, 59 39, 50 61 C 41 39, 43 25, 50 19 Z" />
                <circle class="svg-heater-boss" cx="50" cy="40" r="7" />
                <circle class="svg-heater-rivet" cx="35" cy="32" r="2.4" />
                <circle class="svg-heater-rivet" cx="65" cy="32" r="2.4" />
                <circle class="svg-heater-rivet" cx="39" cy="52" r="2.4" />
                <circle class="svg-heater-rivet" cx="61" cy="52" r="2.4" />
              </svg>
              <span class="icon-shield-glint"></span>
            </span>
          </div>
        `;
      case "pixel":
        return `
          <div class="weapon-card__icon weapon-card__icon--pixel" aria-hidden="true">
            <span class="weapon-card__art-group weapon-card__art-group--pixel">
              <span class="icon-pixel-block icon-pixel-block--main"></span>
              <span class="icon-pixel-block icon-pixel-block--top"></span>
              <span class="icon-pixel-block icon-pixel-block--side"></span>
              <span class="icon-pixel-block icon-pixel-block--tiny-a"></span>
              <span class="icon-pixel-block icon-pixel-block--tiny-b"></span>
              <span class="icon-pixel-glint" style="left:calc(50% - 8px); top:28px;"></span>
              <span class="icon-pixel-glint" style="left:calc(50% + 18px); top:20px; width:5px; height:5px;"></span>
            </span>
          </div>
        `;
      case "spaghetti-noodle":
        return `
          <div class="weapon-card__icon weapon-card__icon--spaghetti-noodle" aria-hidden="true">
            <span class="weapon-card__art-group weapon-card__art-group--spaghetti-noodle">
              <svg class="weapon-card__svg-icon weapon-card__svg-icon--noodle" viewBox="0 0 100 64" aria-hidden="true">
                <path class="svg-noodle-shadow" d="M12 28 C 24 8, 38 40, 50 30 S 73 14, 88 34" />
                <path class="svg-noodle-main" d="M12 24 C 24 4, 38 36, 50 26 S 73 10, 88 30" />
                <path class="svg-noodle-highlight" d="M16 18 C 28 7, 39 31, 50 21 S 70 12, 82 24" />
                <path class="svg-noodle-kink" d="M56 34 C 60 42, 70 43, 74 34" />
              </svg>
              <span class="icon-noodle-spark" style="left:calc(50% - 20px); top:26px;"></span>
              <span class="icon-noodle-spark" style="left:calc(50% + 18px); top:42px; width:4px; height:4px;"></span>
            </span>
          </div>
        `;
      default:
        return `<div class="weapon-card__icon" aria-hidden="true"></div>`;
    }
  };

  elements.weaponGrid.innerHTML = SELECTABLE_WEAPONS.map(
    (weapon) => `
      <button class="weapon-card ${weapon.id === selectedWeaponId ? "selected" : ""}" type="button" data-weapon-id="${weapon.id}">
        ${renderWeaponIcon(weapon.id)}
        <div class="weapon-card__title-row">
          <h3>${weapon.name}</h3>
          <span class="weapon-card__tag">${weapon.tag}</span>
        </div>
        <p>${weapon.flavor}</p>
      </button>
    `,
  ).join("");

  elements.weaponGrid.querySelectorAll(".weapon-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectedWeaponId = card.dataset.weaponId;
      playSound("menu-move");
      updateMenuSelection();
    });
  });
}

function startBattle() {
  battle = createBattle();
  input.left = false;
  input.right = false;
  resetJoystick();
  elements.resultOverlay.classList.add("hidden");
  elements.roundPrompt.textContent = `${battle.stage.name}. Break the dummy rock before it breaks you.`;
  showScreen("battle");
  syncBattleHud();
}

function returnToMenu() {
  battle = null;
  input.left = false;
  input.right = false;
  resetJoystick();
  resetQueuedInputs();
  showScreen("menu");
}

function resetQueuedInputs() {
  input.jumpQueued = false;
  input.swingQueued = false;
  input.abilityQueued = false;
}

function queueAction(action) {
  if (action === "jump") {
    input.jumpQueued = true;
  }

  if (action === "swing") {
    input.swingQueued = true;
  }

  if (action === "ability") {
    input.abilityQueued = true;
  }
}

function addFloatingText(x, y, text, color = "#fff2d3") {
  if (!battle) {
    return;
  }

  battle.floatingTexts.push({
    x,
    y,
    text,
    color,
    life: 0.95,
  });
}

function spawnCrumbleEffect(fighter) {
  if (!battle) {
    return;
  }

  for (let pebble = 0; pebble < 16; pebble += 1) {
    const angle = -1.8 + (pebble / 15) * 2.5;
    const speed = 120 + Math.random() * 180;
    battle.effects.push({
      kind: "crumble",
      x: fighter.x + (Math.random() - 0.5) * 48,
      y: fighter.y - 54 + (Math.random() - 0.5) * 34,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 120,
      radius: 6 + Math.random() * 10,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 7,
      color: fighter.tint.body,
      outline: fighter.tint.outline,
      life: 1.05 + Math.random() * 0.35,
      bounce: 0,
    });
  }
}

function isBlocking(fighter) {
  return battle && battle.time < fighter.blockUntil;
}

function getAttackProgress(fighter) {
  if (!battle || !fighter.attackState) {
    return 0;
  }

  return clamp((battle.time - fighter.attackState.startedAt) / fighter.attackState.duration, 0, 1);
}

function getDisplayedWeapon(fighter) {
  return fighter.attackState?.weaponId ?? fighter.weaponId;
}

function getBodyRect(fighter) {
  return {
    left: fighter.x - fighter.width * 0.4,
    right: fighter.x + fighter.width * 0.4,
    top: fighter.y - fighter.height,
    bottom: fighter.y,
  };
}

function rectsOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function resolveMeleeHit(attack) {
  if (attack.hit) {
    return;
  }

  const source = attack.owner;
  const target = attack.target;
  const hitBox = {
    left: source.x + source.facing * 28 + (source.facing > 0 ? 0 : -attack.range),
    right: source.x + source.facing * 28 + (source.facing > 0 ? attack.range : 0),
    top: source.y - attack.height,
    bottom: source.y - 10,
  };

  if (rectsOverlap(hitBox, getBodyRect(target))) {
    attack.hit = true;
    if (attack.onContact) {
      attack.onContact();
    }
    applyDamage(source, target, attack.damage, attack.label, {
      knockback: attack.knockback,
      launch: attack.launch,
    });
  }
}

function applyDamage(source, target, amount, label, options = {}) {
  if (!battle || battle.over) {
    return false;
  }

  const blocked = isBlocking(target) && !options.unblockable;
  if (blocked) {
    addFloatingText(target.x, target.y - target.height - 18, "Blocked", "#a8dcff");
    target.hitFlash = 0.08;
    target.knockbackVx = source.x < target.x ? 60 : -60;
    target.knockbackUntil = battle.time + 0.08;
    return false;
  }

  target.health = clamp(target.health - amount, 0, MAX_HEALTH);
  target.hitFlash = 0.18;
  target.knockbackVx = source.x < target.x ? options.knockback ?? 140 : -(options.knockback ?? 140);
  target.knockbackUntil = battle.time + (options.knockbackDuration ?? 0.16);
  target.vy -= options.launch ?? 0;
  addFloatingText(target.x, target.y - target.height - 18, `${label} -${amount}`, options.color ?? "#fff0ce");

  if (target.health <= 0) {
    target.dead = true;
    target.deathAt = battle.time;
    target.vx = 0;
    target.vy = 0;
    target.attackState = null;
    target.knockbackVx = 0;
    target.knockbackUntil = battle.time;
    spawnCrumbleEffect(target);
    addFloatingText(target.x, target.y - target.height - 40, "Crumbled", "#fff3d1");
    battle.over = true;
    battle.winner = source.role;
    battle.resultAt = battle.time + 0.55;
    battle.resultShown = false;
    elements.resultTitle.textContent = source.role === "player" ? "You Crushed It" : "Dummy Rock Wins";
    elements.resultText.textContent =
      source.role === "player"
        ? "Your rock held steady and sent the dummy back to gravel school."
        : "The dummy rock took this one. Swap weapons and try another matchup.";
  }

  return true;
}

function startMeleeAttack(owner, target, config) {
  const weaponId = config.weaponId ?? owner.weaponId;
  owner.attackState = {
    type: config.type,
    startedAt: battle.time,
    duration: config.duration,
    weaponId,
  };
  battle.effects.push({
    kind: "melee",
    owner,
    target,
    damage: config.damage,
    range: config.range,
    height: config.height ?? 112,
    label: config.label,
    launch: config.launch ?? 0,
    knockback: config.knockback ?? 150,
    windup: config.windup,
    activeFor: config.activeFor,
    fadeFor: config.fadeFor ?? (config.type === "perfect-slice" ? 0.12 : 0.16),
    age: 0,
    hit: false,
    type: config.type,
    weaponId,
    onContact: config.onContact,
  });
}

function useSwing(fighter, target) {
  if (!battle || battle.over || battle.time - fighter.lastSwingAt < 1) {
    return;
  }

  const weaponId = fighter.weaponId;
  if (weaponId === "dumpling" || weaponId === "bare-rock") {
    if (fighter.role === "player") {
      addFloatingText(
        fighter.x,
        fighter.y - fighter.height - 20,
        weaponId === "bare-rock" ? "No weapon" : "No swing",
        "#ffd1ac",
      );
    }
    return;
  }

  fighter.lastSwingAt = battle.time;
  playSound("swing");

  if (weaponId === "shield") {
    fighter.attackState = { type: "block", startedAt: battle.time, duration: 0.7 };
    fighter.blockUntil = battle.time + 0.7;
    addFloatingText(fighter.x, fighter.y - fighter.height - 20, "Block Up", "#b8e6ff");
    return;
  }

  if (weaponId === "wooden-sword") {
    startMeleeAttack(fighter, target, {
      type: "swing",
      duration: 0.28,
      windup: 0.08,
      activeFor: 0.12,
      damage: 10,
      range: 108,
      label: "Wood",
    });
    return;
  }

  if (weaponId === "master-blade") {
    startMeleeAttack(fighter, target, {
      type: "swing",
      duration: 0.24,
      windup: 0.05,
      activeFor: 0.11,
      damage: 15,
      range: 116,
      label: "Slice",
      knockback: 170,
    });
    return;
  }

  if (weaponId === "pixel") {
    startMeleeAttack(fighter, target, {
      type: "swing",
      duration: 0.26,
      windup: 0.06,
      activeFor: 0.12,
      damage: 25,
      range: 104,
      label: "Pixel",
      knockback: 180,
    });
    return;
  }

  if (weaponId === "spaghetti-noodle") {
    startMeleeAttack(fighter, target, {
      type: "swing",
      duration: 0.32,
      windup: 0.07,
      activeFor: 0.14,
      damage: 10,
      range: 96,
      label: "Noodle",
      knockback: 120,
      onContact: () => {
        fighter.weaponId = "bare-rock";
        addFloatingText(fighter.x, fighter.y - fighter.height - 26, "Noodle dropped", "#ffe4a8");
      },
    });
  }
}

function useAbility(fighter, target) {
  if (!battle || battle.over || battle.time - fighter.lastAbilityAt < 10) {
    return;
  }

  if (fighter.weaponId === "bare-rock") {
    if (fighter.role === "player") {
      addFloatingText(fighter.x, fighter.y - fighter.height - 22, "No ability", "#ffd1ac");
    }
    return;
  }

  fighter.lastAbilityAt = battle.time;
  playSound("ability");

  switch (fighter.weaponId) {
    case "wooden-sword": {
      fighter.attackState = { type: "dash", startedAt: battle.time, duration: 0.34 };
      fighter.dashUntil = battle.time + 0.34;
      addFloatingText(fighter.x, fighter.y - fighter.height - 22, "Dash", "#fff1be");
      break;
    }
    case "master-blade": {
      startMeleeAttack(fighter, target, {
        type: "perfect-slice",
        duration: 0.18,
        windup: 0.03,
        activeFor: 0.08,
        damage: 25,
        range: 138,
        label: "Perfect",
        knockback: 220,
      });
      break;
    }
    case "pixel": {
      battle.effects.push({
        kind: "pixel-drop",
        owner: fighter,
        target,
        x: target.x,
        y: -120,
        width: 70,
        height: 70,
        delay: 0.45,
        timer: 0,
        vy: 0,
        damage: 50,
        hit: false,
      });
      addFloatingText(target.x, 130, "Incoming block", "#ffe29c");
      break;
    }
    case "dumpling": {
      battle.projectiles.push({
        kind: "dumpling",
        owner: fighter,
        target,
        x: fighter.x + fighter.facing * 54,
        y: fighter.y - 92,
        vx: fighter.facing * 460,
        vy: -260,
        radius: 26,
        age: 0,
        damage: 100,
      });
      break;
    }
    case "shield": {
      battle.projectiles.push({
        kind: "shield",
        owner: fighter,
        target,
        x: fighter.x + fighter.facing * 58,
        y: fighter.y - 88,
        vx: fighter.facing * 640,
        vy: -10,
        radius: 24,
        age: 0,
        damage: 20,
        turnAt: 0.55,
        hit: false,
      });
      break;
    }
    case "spaghetti-noodle": {
      battle.projectiles.push({
        kind: "spaghetti",
        owner: fighter,
        target,
        x: fighter.x + fighter.facing * 40,
        y: fighter.y - 84,
        vx: fighter.facing * 250,
        vy: -60,
        radius: 18,
        age: 0,
        damage: 5,
      });
      break;
    }
    default:
      break;
  }
}

function updatePlayer(fighter, target) {
  const moveAxis = clamp((input.right ? 1 : 0) - (input.left ? 1 : 0) + input.joystickX, -1, 1);
  fighter.moveAxis = moveAxis;

  if (input.jumpQueued && fighter.onGround) {
    playSound("jump");
    fighter.vy = -980;
    fighter.onGround = false;
  }

  if (input.swingQueued) {
    useSwing(fighter, target);
  }

  if (input.abilityQueued) {
    useAbility(fighter, target);
  }
}

function maybeAiUseAttack(ai, player, distance) {
  const swingReady = battle.time - ai.lastSwingAt >= 1;
  const abilityReady = battle.time - ai.lastAbilityAt >= 10;

  if (ai.weaponId === "shield" && swingReady && distance < 180 && player.attackState && Math.random() > 0.35) {
    useSwing(ai, player);
    return;
  }

  if (abilityReady) {
    if (ai.weaponId === "dumpling" && distance < 460) {
      useAbility(ai, player);
      return;
    }

    if (ai.weaponId === "pixel" && distance < 420) {
      useAbility(ai, player);
      return;
    }

    if (ai.weaponId === "shield" && distance < 420) {
      useAbility(ai, player);
      return;
    }

    if (ai.weaponId === "wooden-sword" && distance > 120 && distance < 380) {
      useAbility(ai, player);
      return;
    }

    if (ai.weaponId === "master-blade" && distance < 160) {
      useAbility(ai, player);
      return;
    }

    if (ai.weaponId === "spaghetti-noodle" && distance < 180) {
      useAbility(ai, player);
      return;
    }
  }

  if (!swingReady) {
    return;
  }

  if (ai.weaponId === "wooden-sword" && distance < 110) {
    useSwing(ai, player);
  } else if (ai.weaponId === "master-blade" && distance < 124) {
    useSwing(ai, player);
  } else if (ai.weaponId === "pixel" && distance < 118) {
    useSwing(ai, player);
  } else if (ai.weaponId === "spaghetti-noodle" && distance < 104) {
    useSwing(ai, player);
  }
}

function updateAI(fighter, target) {
  const dx = target.x - fighter.x;
  const distance = Math.abs(dx);
  let desiredDistance = 120;

  if (fighter.weaponId === "dumpling" || fighter.weaponId === "pixel") {
    desiredDistance = 170;
  }

  if (fighter.weaponId === "shield") {
    desiredDistance = 150;
  }

  if (fighter.weaponId === "spaghetti-noodle") {
    desiredDistance = 125;
  }

  fighter.moveAxis = 0;
  if (distance > desiredDistance + 18) {
    fighter.moveAxis = Math.sign(dx);
  } else if (distance < desiredDistance - 32) {
    fighter.moveAxis = -Math.sign(dx) * 0.5;
  }

  if (battle.time >= fighter.aiThinkAt) {
    fighter.aiThinkAt = battle.time + 0.3 + Math.random() * 0.45;
    maybeAiUseAttack(fighter, target, distance);

    if (fighter.onGround && Math.random() > 0.82 && target.y < fighter.y - 36) {
      fighter.vy = -730;
      fighter.onGround = false;
    }
  }
}

function findSupportingPlatform(fighter, previousY) {
  if (!battle || fighter.vy < 0) {
    return null;
  }

  const halfBody = fighter.width * 0.28;
  let landingPlatform = null;

  battle.platforms.forEach((platform) => {
    const withinPlatform =
      fighter.x + halfBody > platform.x - platform.width / 2 &&
      fighter.x - halfBody < platform.x + platform.width / 2;
    const crossingTop = previousY <= platform.y && fighter.y >= platform.y;

    if (withinPlatform && crossingTop) {
      if (!landingPlatform || platform.y < landingPlatform.y) {
        landingPlatform = platform;
      }
    }
  });

  return landingPlatform;
}

function updateMovement(fighter, target, dt) {
  fighter.facing = target.x >= fighter.x ? 1 : -1;
  const previousY = fighter.y;

  const dashing = battle.time < fighter.dashUntil;
  const inKnockback = battle.time < fighter.knockbackUntil;
  if (dashing) {
    fighter.vx = fighter.facing * 860;
  } else if (inKnockback) {
    fighter.vx = fighter.knockbackVx;
    fighter.knockbackVx *= fighter.onGround ? 0.84 : 0.92;
  } else if (isBlocking(fighter)) {
    fighter.vx = fighter.moveAxis * 70;
  } else {
    fighter.vx = fighter.moveAxis * 260;
  }

  fighter.vy += ARENA.gravity * dt;
  fighter.x += fighter.vx * dt;
  fighter.y += fighter.vy * dt;
  fighter.onGround = false;

  const supportingPlatform = findSupportingPlatform(fighter, previousY);
  if (supportingPlatform) {
    fighter.y = supportingPlatform.y;
    fighter.vy = 0;
    fighter.onGround = true;
  } else if (fighter.y >= ARENA.groundY) {
    fighter.y = ARENA.groundY;
    fighter.vy = 0;
    fighter.onGround = true;
  }

  fighter.x = clamp(fighter.x, 80, ARENA.width - 80);

  if (fighter.hitFlash > 0) {
    fighter.hitFlash = Math.max(0, fighter.hitFlash - dt);
  }

  if (fighter.attackState && battle.time > fighter.attackState.startedAt + fighter.attackState.duration) {
    fighter.attackState = null;
  }
}

function keepFightersSeparated() {
  if (!battle) {
    return;
  }

  const { player, enemy } = battle;
  const dx = enemy.x - player.x;
  const minDistance = 98;
  const verticalSeparation = Math.abs(player.y - enemy.y);
  const allowJumpOver =
    verticalSeparation > 70 && (!player.onGround || !enemy.onGround);

  if (allowJumpOver) {
    return;
  }

  if (Math.abs(dx) < minDistance) {
    const push = (minDistance - Math.abs(dx)) / 2;
    if (dx >= 0) {
      player.x -= push;
      enemy.x += push;
    } else {
      player.x += push;
      enemy.x -= push;
    }
  }

  player.x = clamp(player.x, 80, ARENA.width - 80);
  enemy.x = clamp(enemy.x, 80, ARENA.width - 80);
}

function updateEffects(dt) {
  battle.effects = battle.effects.filter((effect) => {
    if (effect.kind === "melee") {
      effect.age += dt;
      if (effect.age >= effect.windup && effect.age <= effect.windup + effect.activeFor) {
        resolveMeleeHit(effect);
      }
      return effect.age < effect.windup + effect.activeFor + effect.fadeFor;
    }

    if (effect.kind === "pixel-drop") {
      effect.timer += dt;
      if (effect.timer >= effect.delay) {
        effect.vy += 2800 * dt;
        effect.y += effect.vy * dt;

        const targetRect = getBodyRect(effect.target);
        const blockRect = {
          left: effect.x - effect.width * 0.5,
          right: effect.x + effect.width * 0.5,
          top: effect.y - effect.height * 0.5,
          bottom: effect.y + effect.height * 0.5,
        };

        if (!effect.hit && rectsOverlap(blockRect, targetRect)) {
          effect.hit = true;
          applyDamage(effect.owner, effect.target, effect.damage, "Crush", {
            knockback: 120,
            launch: 260,
          });
        }

        if (effect.y >= ARENA.groundY - 34) {
          if (!effect.hit && Math.abs(effect.target.x - effect.x) < 72) {
            effect.hit = true;
            applyDamage(effect.owner, effect.target, effect.damage, "Crush", {
              knockback: 120,
              launch: 220,
            });
          }
          return false;
        }
      }
      return true;
    }

    if (effect.kind === "crumble") {
      effect.life -= dt;
      effect.rotation += effect.rotationSpeed * dt;
      effect.vy += 1500 * dt;
      effect.x += effect.vx * dt;
      effect.y += effect.vy * dt;

      if (effect.y >= ARENA.groundY - effect.radius) {
        effect.y = ARENA.groundY - effect.radius;
        if (effect.bounce < 1) {
          effect.vy *= -0.28;
          effect.vx *= 0.72;
          effect.bounce += 1;
        } else {
          effect.vy = 0;
          effect.vx *= 0.9;
        }
      }

      return effect.life > 0;
    }

    return false;
  });
}

function explodeDumpling(projectile) {
  const target = projectile.target;
  if (Math.abs(target.x - projectile.x) < 84 && Math.abs(target.y - projectile.y) < 120) {
    applyDamage(projectile.owner, target, projectile.damage, "Boom", {
      knockback: 250,
      launch: 250,
      color: "#ffd2a5",
    });
  } else {
    addFloatingText(projectile.x, projectile.y, "Whiff", "#d9dadc");
  }
}

function updateProjectiles(dt) {
  battle.projectiles = battle.projectiles.filter((projectile) => {
    projectile.age += dt;

    if (projectile.kind === "dumpling") {
      projectile.vy += 1400 * dt;
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;

      const targetRect = getBodyRect(projectile.target);
      const projectileRect = {
        left: projectile.x - projectile.radius,
        right: projectile.x + projectile.radius,
        top: projectile.y - projectile.radius,
        bottom: projectile.y + projectile.radius,
      };

      if (rectsOverlap(projectileRect, targetRect) || projectile.y >= ARENA.groundY - 16) {
        explodeDumpling(projectile);
        return false;
      }

      return projectile.age < 2.6;
    }

    if (projectile.kind === "spaghetti") {
      projectile.vy += 900 * dt;
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;

      const targetRect = getBodyRect(projectile.target);
      const projectileRect = {
        left: projectile.x - projectile.radius,
        right: projectile.x + projectile.radius,
        top: projectile.y - projectile.radius * 0.6,
        bottom: projectile.y + projectile.radius * 0.6,
      };

      if (rectsOverlap(projectileRect, targetRect)) {
        applyDamage(projectile.owner, projectile.target, projectile.damage, "Noodle", {
          knockback: 70,
          color: "#ffe7a8",
        });
        return false;
      }

      if (
        projectile.age > 0.75 ||
        projectile.y >= ARENA.groundY - 18 ||
        Math.abs(projectile.x - projectile.owner.x) > 180
      ) {
        return false;
      }

      return true;
    }

    if (projectile.kind === "shield") {
      if (projectile.age > projectile.turnAt) {
        projectile.vx += (projectile.owner.x - projectile.x) * 6 * dt;
        projectile.vy += (projectile.owner.y - 80 - projectile.y) * 6 * dt;
      }

      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;

      const targetRect = getBodyRect(projectile.target);
      const projectileRect = {
        left: projectile.x - projectile.radius,
        right: projectile.x + projectile.radius,
        top: projectile.y - projectile.radius,
        bottom: projectile.y + projectile.radius,
      };

      if (!projectile.hit && rectsOverlap(projectileRect, targetRect)) {
        projectile.hit = true;
        applyDamage(projectile.owner, projectile.target, projectile.damage, "Slice", {
          knockback: 180,
          launch: 60,
          color: "#d9efff",
        });
      }

      if (projectile.age > projectile.turnAt && Math.abs(projectile.x - projectile.owner.x) < 44) {
        return false;
      }

      return projectile.age < 1.7;
    }

    return false;
  });
}

function updateFloatingTexts(dt) {
  battle.floatingTexts = battle.floatingTexts.filter((item) => {
    item.life -= dt;
    item.y -= 34 * dt;
    return item.life > 0;
  });
}

function syncBattleHud() {
  if (!battle) {
    return;
  }

  const { player, enemy } = battle;
  elements.playerWeaponLabel.textContent = getWeapon(player).name;
  elements.enemyWeaponLabel.textContent = getWeapon(enemy).name;
  elements.playerHealthFill.style.width = `${(player.health / MAX_HEALTH) * 100}%`;
  elements.enemyHealthFill.style.width = `${(enemy.health / MAX_HEALTH) * 100}%`;
  elements.playerHealthText.textContent = `${Math.round(player.health)} / ${MAX_HEALTH}`;
  elements.enemyHealthText.textContent = `${Math.round(enemy.health)} / ${MAX_HEALTH}`;

  if (battle.over) {
    elements.matchStatus.textContent = "KO!";
    elements.matchDetail.textContent =
      battle.winner === "player"
        ? "The player rock won this round."
        : "The dummy rock held the arena this time.";
  } else if (battle.introTimer > 0) {
    elements.matchStatus.textContent = "Fight!";
    elements.matchDetail.textContent = `${getWeapon(player).name} vs ${getWeapon(enemy).name} at ${battle.stage.name}`;
  } else {
    elements.matchStatus.textContent = "Battle Live";
    elements.matchDetail.textContent = `${getWeapon(player).name} vs ${getWeapon(enemy).name} at ${battle.stage.name}`;
  }

  elements.combatCaption.textContent =
    `${battle.stage.name} | ${getWeapon(player).name}: ${getWeapon(player).abilityText} | Dummy rock rolled ${getWeapon(enemy).name}.`;

  const swingCooldown = Math.max(0, 1 - (battle.time - player.lastSwingAt));
  const abilityCooldown = Math.max(0, 10 - (battle.time - player.lastAbilityAt));
  const noSwing = player.weaponId === "dumpling" || player.weaponId === "bare-rock";
  const noAbility = player.weaponId === "bare-rock";

  elements.swingCooldownText.textContent = player.weaponId === "bare-rock" ? "No weapon" : noSwing ? "No swing" : formatCooldown(swingCooldown);
  elements.abilityCooldownText.textContent = noAbility ? "No weapon" : formatCooldown(abilityCooldown);
  elements.swingButton.classList.toggle("disabled", noSwing || swingCooldown > 0);
  elements.abilityButton.classList.toggle("disabled", noAbility || abilityCooldown > 0);
}

function updateBattle(dt) {
  if (!battle) {
    return;
  }

  battle.time += dt;
  if (battle.introTimer > 0) {
    battle.introTimer = Math.max(0, battle.introTimer - dt);
    if (battle.introTimer === 0) {
      elements.roundPrompt.textContent = `${battle.stage.name}: move, jump, swing, and unleash your weapon ability.`;
    }
  }

  const { player, enemy } = battle;

  if (!battle.over) {
    updatePlayer(player, enemy);
    updateAI(enemy, player);
    updateMovement(player, enemy, dt);
    updateMovement(enemy, player, dt);
    keepFightersSeparated();
    updateProjectiles(dt);
  }

  updateEffects(dt);
  updateFloatingTexts(dt);

  if (battle.over && !battle.resultShown && battle.time >= battle.resultAt) {
    elements.resultOverlay.classList.remove("hidden");
    battle.resultShown = true;
  }

  syncBattleHud();
  resetQueuedInputs();
}

function getSceneTime() {
  return battle ? battle.time : performance.now() / 1000;
}

function drawDoodleCloud(x, y, scale, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = fill;
  ctx.strokeStyle = "rgba(98, 72, 118, 0.45)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-44, 14);
  ctx.bezierCurveTo(-64, -10, -38, -34, -8, -24);
  ctx.bezierCurveTo(2, -50, 38, -48, 50, -18);
  ctx.bezierCurveTo(82, -26, 102, 2, 86, 24);
  ctx.bezierCurveTo(68, 42, 28, 40, 8, 26);
  ctx.bezierCurveTo(-14, 42, -40, 38, -44, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-20, -10);
  ctx.quadraticCurveTo(0, -24, 20, -10);
  ctx.moveTo(28, -6);
  ctx.quadraticCurveTo(42, -16, 58, -6);
  ctx.moveTo(-30, 8);
  ctx.quadraticCurveTo(-8, 24, 12, 10);
  ctx.moveTo(10, 14);
  ctx.quadraticCurveTo(32, 26, 52, 12);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.beginPath();
  ctx.arc(-16, -18, 5, 0, Math.PI * 2);
  ctx.arc(18, -24, 4, 0, Math.PI * 2);
  ctx.arc(44, -12, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawDoodleFlower(x, y, scale, petalColor, centerColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "#6b7b3b";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-4, 16, 0, 34);
  ctx.stroke();

  for (let i = 0; i < 5; i += 1) {
    const angle = (Math.PI * 2 * i) / 5;
    const px = Math.cos(angle) * 12;
    const py = Math.sin(angle) * 12 - 20;
    ctx.fillStyle = petalColor;
    ctx.strokeStyle = "rgba(108, 59, 71, 0.4)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(px, py, 9, 6, angle, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, -20, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
  ctx.beginPath();
  ctx.arc(-2, -22, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#7fb056";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(-7, 12, 8, 4, -0.6, 0, Math.PI * 2);
  ctx.ellipse(8, 16, 9, 4, 0.55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawDoodleCrystal(x, y, scale, fillA, fillB) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = "rgba(52, 45, 92, 0.48)";
  ctx.lineWidth = 4;

  ctx.fillStyle = fillA;
  ctx.beginPath();
  ctx.moveTo(-18, 12);
  ctx.lineTo(-8, -28);
  ctx.lineTo(10, -6);
  ctx.lineTo(2, 24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = fillB;
  ctx.beginPath();
  ctx.moveTo(2, 24);
  ctx.lineTo(10, -6);
  ctx.lineTo(26, 16);
  ctx.lineTo(12, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-7, -16);
  ctx.lineTo(2, -4);
  ctx.moveTo(12, 2);
  ctx.lineTo(18, 12);
  ctx.moveTo(0, -6);
  ctx.lineTo(6, 12);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  ctx.beginPath();
  ctx.arc(-2, 4, 3, 0, Math.PI * 2);
  ctx.arc(12, 18, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStageSparkles(stage, sceneTime) {
  const count = stage.sparkleCount ?? 18;
  for (let i = 0; i < count; i += 1) {
    const ratio = count === 1 ? 0.5 : i / (count - 1);
    const x = 80 + ratio * (ARENA.width - 160);
    const y =
      96
      + Math.sin(i * 0.86 + stage.sparkleSeed) * 20
      + Math.cos(i * 0.38 + stage.sparkleSeed * 1.6) * 10;
    const alpha = 0.08 + (0.04 + (i % 3) * 0.015) * (0.5 + 0.5 * Math.sin(sceneTime * 1.4 + i * 0.8 + stage.sparkleSeed));
    ctx.fillStyle = (stage.sparkleColor ?? "rgba(255, 255, 255, 0.12)")
      .replace(/[\d.]+\)$/u, `${alpha.toFixed(3)})`);
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSkyOrb(orb) {
  ctx.save();
  ctx.fillStyle = orb.fill;
  ctx.strokeStyle = orb.outline;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (orb.mode === "moon") {
    ctx.fillStyle = "rgba(180, 164, 134, 0.18)";
    ctx.beginPath();
    ctx.arc(orb.x - orb.radius * 0.24, orb.y - orb.radius * 0.18, orb.radius * 0.14, 0, Math.PI * 2);
    ctx.arc(orb.x + orb.radius * 0.16, orb.y - orb.radius * 0.02, orb.radius * 0.12, 0, Math.PI * 2);
    ctx.arc(orb.x - orb.radius * 0.02, orb.y + orb.radius * 0.24, orb.radius * 0.1, 0, Math.PI * 2);
    ctx.fill();

    if (orb.ringColor) {
      ctx.strokeStyle = orb.ringColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.radius + 18, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  ctx.strokeStyle = orb.rayColor;
  ctx.lineWidth = 4;
  const rayCount = orb.rayCount ?? 10;
  for (let i = 0; i < rayCount; i += 1) {
    const angle = (Math.PI * 2 * i) / rayCount;
    const x1 = orb.x + Math.cos(angle) * (orb.rayInner ?? orb.radius + 16);
    const y1 = orb.y + Math.sin(angle) * (orb.rayInner ?? orb.radius + 16);
    const x2 = orb.x + Math.cos(angle) * (orb.rayOuter ?? orb.radius + 42);
    const y2 = orb.y + Math.sin(angle) * (orb.rayOuter ?? orb.radius + 42);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTerrainBand(band) {
  const step = band.step ?? 120;
  const points = [];
  for (let x = -step; x <= ARENA.width + step; x += step) {
    const y =
      band.baseY
      + Math.sin(x * band.wave + band.seed) * band.amplitude
      + Math.cos(x * band.wave * 0.53 + band.seed * 1.8) * band.amplitude * (band.secondary ?? 0.42);
    points.push({ x, y });
  }

  ctx.save();
  ctx.fillStyle = band.fill;
  ctx.strokeStyle = band.stroke;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(points[0].x, ARENA.height);
  ctx.lineTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    const previous = points[i - 1];
    const current = points[i];
    const midX = (previous.x + current.x) / 2;
    const midY = (previous.y + current.y) / 2;
    ctx.quadraticCurveTo(previous.x, previous.y, midX, midY);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last.x, last.y);
  ctx.lineTo(last.x, ARENA.height);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (band.highlight) {
    ctx.strokeStyle = band.highlight;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y - 10);
    for (let i = 1; i < points.length; i += 1) {
      const previous = points[i - 1];
      const current = points[i];
      const midX = (previous.x + current.x) / 2;
      const midY = (previous.y + current.y) / 2 - 10;
      ctx.quadraticCurveTo(previous.x, previous.y - 10, midX, midY);
    }
    ctx.lineTo(last.x, last.y - 10);
    ctx.stroke();
  }

  ctx.restore();
}

function drawGroundLines(config) {
  ctx.save();
  ctx.strokeStyle = config.color;
  ctx.lineWidth = 4;
  for (let x = 40; x < ARENA.width; x += config.spacing) {
    const y = config.y + Math.sin(x * config.wave + (config.seed ?? 0)) * config.amplitude;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 18, y - 14, x + 42, y + Math.cos(x * config.wave * 1.1) * config.amplitude);
    ctx.quadraticCurveTo(x + 60, y + 12, x + 82, y + Math.sin(x * config.wave * 0.94) * config.amplitude * 0.8);
    ctx.stroke();
  }
  ctx.restore();
}

function drawGroundPuffs(config) {
  ctx.save();
  ctx.fillStyle = config.color;
  for (let x = 70; x < ARENA.width; x += config.spacing) {
    const y = config.y + Math.sin(x * config.wave + (config.seed ?? 0)) * config.amplitude;
    ctx.beginPath();
    ctx.ellipse(x, y, 30, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGroundStalks(config) {
  const sceneTime = getSceneTime();
  ctx.save();
  ctx.strokeStyle = config.color;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let x = 92; x < ARENA.width; x += config.spacing) {
    const sway = Math.sin(sceneTime * 1.35 + x * 0.015 + (config.seed ?? 0)) * 7;
    ctx.beginPath();
    ctx.moveTo(x, config.baseY);
    ctx.quadraticCurveTo(x + 6 + sway * 0.35, config.topY + 24, x + 2 + sway, config.topY);
    ctx.moveTo(x + 2 + sway * 0.7, config.topY + 16);
    ctx.quadraticCurveTo(x - 10 + sway * 0.2, config.topY + 2, x - 12 + sway * 0.1, config.topY - 14);
    ctx.moveTo(x + 2 + sway * 0.7, config.topY + 12);
    ctx.quadraticCurveTo(x + 16 + sway * 0.9, config.topY - 2, x + 18 + sway, config.topY - 18);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBackground() {
  ctx.clearRect(0, 0, ARENA.width, ARENA.height);

  const stage = battle?.stage ?? STAGES[0];
  const sceneTime = getSceneTime();
  const skyGradient = ctx.createLinearGradient(0, 0, 0, ARENA.height);
  stage.sky.forEach((color, index) => {
    skyGradient.addColorStop(index / (stage.sky.length - 1), color);
  });
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, ARENA.width, ARENA.height);

  drawStageSparkles(stage, sceneTime);
  drawSkyOrb(stage.orb);
  stage.clouds.forEach((cloud, index) => {
    const travelSpan = ARENA.width + 320;
    const driftSpeed = 5 + index * 1.4;
    const driftX = ((cloud.x + sceneTime * driftSpeed + index * 90) % travelSpan) - 160;
    const bobY = cloud.y + Math.sin(sceneTime * (0.34 + index * 0.06) + stage.sparkleSeed + index) * 7;
    drawDoodleCloud(driftX, bobY, cloud.scale, cloud.fill);
  });
  stage.bands.forEach((band) => {
    drawTerrainBand(band);
  });
  drawGroundLines(stage.groundLines);
  drawGroundPuffs(stage.groundPuffs);
  stage.crystals.forEach((crystal) => {
    drawDoodleCrystal(crystal.x, crystal.y, crystal.scale, crystal.fillA, crystal.fillB);
  });
  stage.flowers.forEach((flower) => {
    drawDoodleFlower(flower.x, flower.y, flower.scale, flower.petal, flower.center);
  });
  drawGroundStalks(stage.stalks);
}

function drawPlatforms() {
  if (!battle) {
    return;
  }

  const sceneTime = getSceneTime();
  battle.platforms.forEach((platform, index) => {
    ctx.save();

    ctx.fillStyle = "rgba(54, 34, 76, 0.18)";
    ctx.beginPath();
    ctx.ellipse(platform.x, platform.y + 18, platform.width * 0.34, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = platform.stone;
    ctx.strokeStyle = "rgba(65, 46, 82, 0.5)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(platform.x - platform.width / 2, platform.y);
    ctx.quadraticCurveTo(platform.x - platform.width * 0.32, platform.y + 10, platform.x - platform.width * 0.18, platform.y + 20);
    ctx.lineTo(platform.x + platform.width * 0.12, platform.y + 20);
    ctx.quadraticCurveTo(platform.x + platform.width * 0.3, platform.y + 10, platform.x + platform.width / 2, platform.y);
    ctx.quadraticCurveTo(platform.x + platform.width * 0.22, platform.y - 14, platform.x, platform.y - 6);
    ctx.quadraticCurveTo(platform.x - platform.width * 0.24, platform.y - 16, platform.x - platform.width / 2, platform.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = platform.grass;
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(platform.x - platform.width * 0.44, platform.y - 4);
    for (let blade = 0; blade <= 7; blade += 1) {
      const px = platform.x - platform.width * 0.44 + blade * (platform.width * 0.11);
      const py = platform.y - 6 + Math.sin(blade + index) * 3;
      const sway = Math.sin(sceneTime * 1.8 + blade * 0.72 + index * 0.9) * 5;
      const flutter = Math.cos(sceneTime * 2.4 + blade * 0.6 + index) * 1.6;
      ctx.quadraticCurveTo(px + 12 + sway * 0.45, py - 10 - flutter, px + 24 + sway, py + flutter * 0.8);
    }
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    for (let pebble = 0; pebble < 4; pebble += 1) {
      ctx.beginPath();
      ctx.arc(
        platform.x - platform.width * 0.22 + pebble * (platform.width * 0.14),
        platform.y + 8 + ((pebble + index) % 2) * 5,
        4 + (pebble % 2),
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(platform.x - platform.width * 0.16, platform.y + 8);
    ctx.lineTo(platform.x - platform.width * 0.06, platform.y + 18);
    ctx.moveTo(platform.x + platform.width * 0.08, platform.y + 6);
    ctx.lineTo(platform.x + platform.width * 0.18, platform.y + 18);
    ctx.stroke();

    ctx.restore();
  });
}

function drawWeapon(owner) {
  const weapon = getDisplayedWeapon(owner);
  const armX = owner.x + owner.facing * 34;
  const armY = owner.y - 78;
  const attackState = owner.attackState;
  const attackProgress = getAttackProgress(owner);
  const isSwinging = attackState && (attackState.type === "swing" || attackState.type === "perfect-slice");
  let shiftX = 0;
  let shiftY = 0;
  let scaleX = 1;
  let scaleY = 1;

  if (isSwinging) {
    const windupSplit = attackState.type === "perfect-slice" ? 0.2 : weapon === "spaghetti-noodle" ? 0.34 : 0.3;
    if (attackProgress < windupSplit) {
      const windupAmount = easeInOutCubic(clamp(attackProgress / windupSplit, 0, 1));
      shiftX = -12 * windupAmount;
      shiftY = 10 * windupAmount;
    } else {
      const slashAmount = easeOutCubic(clamp((attackProgress - windupSplit) / (1 - windupSplit), 0, 1));
      shiftX = -12 + 18 * slashAmount;
      shiftY = 10 - 18 * slashAmount;
      scaleX = 1 + (weapon === "master-blade" ? 0.12 : 0.08) * (1 - slashAmount * 0.55);
      scaleY = 1 + 0.02 * (1 - slashAmount);
    }
  } else if (attackState?.type === "dash") {
    shiftX = 12;
    shiftY = -8;
  } else if (attackState?.type === "block") {
    shiftX = -8;
    shiftY = -4;
  }

  ctx.save();
  ctx.translate(armX, armY);
  ctx.scale(owner.facing, 1);
  ctx.translate(shiftX, shiftY);
  ctx.scale(scaleX, scaleY);

  if (weapon === "wooden-sword" || weapon === "master-blade") {
    let swordAngle = weapon === "master-blade" ? -0.48 : -0.56;
    if (isSwinging) {
      const pose =
        attackState.type === "perfect-slice"
          ? { wind: -0.96, release: 1.08 }
          : weapon === "master-blade"
            ? { wind: -1.02, release: 0.98 }
            : { wind: -1.18, release: 0.82 };
      const windupSplit = attackState.type === "perfect-slice" ? 0.2 : 0.3;
      if (attackProgress < windupSplit) {
        const amount = easeInOutCubic(clamp(attackProgress / windupSplit, 0, 1));
        swordAngle += (pose.wind - swordAngle) * amount;
      } else {
        const amount = easeOutCubic(clamp((attackProgress - windupSplit) / (1 - windupSplit), 0, 1));
        swordAngle = pose.wind + (pose.release - pose.wind) * amount;
      }
    } else if (attackState?.type === "dash") {
      swordAngle = -0.2;
    }

    ctx.rotate(swordAngle);

    if (isSwinging) {
      ctx.strokeStyle = weapon === "master-blade" ? "rgba(198, 246, 255, 0.58)" : "rgba(255, 221, 176, 0.46)";
      ctx.lineWidth = weapon === "master-blade" ? 3 : 2.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-20, -10);
      ctx.lineTo(10, -20);
      ctx.moveTo(-14, 0);
      ctx.lineTo(18, -8);
      ctx.moveTo(-18, 12);
      ctx.lineTo(8, 4);
      ctx.stroke();
    }

    ctx.fillStyle = weapon === "master-blade" ? "#d7f4ff" : "#9a6a42";
    ctx.beginPath();
    ctx.moveTo(6, -10);
    ctx.lineTo(70, -6);
    ctx.lineTo(76, 0);
    ctx.lineTo(70, 6);
    ctx.lineTo(6, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = weapon === "master-blade" ? "#8ccfe8" : "#6a462d";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = weapon === "master-blade" ? "#f8ffff" : "rgba(255, 223, 178, 0.42)";
    ctx.beginPath();
    ctx.moveTo(12, -4);
    ctx.lineTo(46, -1);
    ctx.lineTo(52, 0);
    ctx.lineTo(46, 1);
    ctx.lineTo(12, 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#5b3b23";
    ctx.fillRect(-10, -12, 22, 20);
    ctx.fillStyle = weapon === "master-blade" ? "#d9c6a1" : "#d4a56f";
    ctx.fillRect(-18, -4, 16, 8);
    ctx.fillStyle = "#6b4329";
    ctx.fillRect(-8, -10, 4, 16);
    ctx.fillRect(-1, -10, 4, 16);
    ctx.fillRect(6, -10, 4, 16);

    ctx.strokeStyle = "rgba(53, 32, 20, 0.32)";
    ctx.beginPath();
    ctx.moveTo(18, -8);
    ctx.lineTo(64, -4);
    ctx.moveTo(20, 8);
    ctx.lineTo(64, 4);
    ctx.stroke();

    if (weapon === "master-blade") {
      ctx.fillStyle = "#7de2ff";
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(6, -10);
      ctx.lineTo(12, -5);
      ctx.lineTo(6, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.6)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  } else if (weapon === "pixel") {
    const pixelAngle = isSwinging
      ? attackProgress < 0.3
        ? -0.5 * easeInOutCubic(clamp(attackProgress / 0.3, 0, 1))
        : -0.5 + 1.05 * easeOutCubic(clamp((attackProgress - 0.3) / 0.7, 0, 1))
      : 0.12;
    ctx.rotate(pixelAngle);
    if (isSwinging) {
      ctx.fillStyle = "rgba(167, 149, 255, 0.22)";
      ctx.fillRect(-16, -18, 18, 18);
      ctx.fillRect(-2, -10, 14, 14);
      ctx.fillRect(10, -2, 10, 10);
    }
    ctx.fillStyle = "#6b3aff";
    const size = owner.attackState ? 24 : 18;
    ctx.fillRect(0, -size / 2, size, size);
    ctx.fillStyle = "#9d84ff";
    ctx.fillRect(4, -size / 2 + 4, size * 0.38, size * 0.38);
    ctx.fillStyle = "#cfc5ff";
    ctx.fillRect(size - 6, -size / 2 + 2, 4, 4);
    ctx.fillStyle = "#4d2aba";
    ctx.fillRect(2, size / 2 - 6, size - 6, 4);
    ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
    ctx.fillRect(2, -size / 2 + 2, 5, 5);
    ctx.fillStyle = "#8464ff";
    ctx.fillRect(size + 2, -size / 2 + 8, 6, 6);
  } else if (weapon === "dumpling") {
    ctx.fillStyle = "#f4d6a0";
    ctx.beginPath();
    ctx.arc(10, 0, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#cf8d57";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.quadraticCurveTo(10, -12, 20, -2);
    ctx.stroke();
    ctx.fillStyle = "rgba(196, 129, 68, 0.45)";
    ctx.beginPath();
    ctx.arc(2, 2, 2.4, 0, Math.PI * 2);
    ctx.arc(10, -5, 2, 0, Math.PI * 2);
    ctx.arc(18, 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (weapon === "spaghetti-noodle") {
    const noodleSwing = isSwinging ? Math.sin(attackProgress * Math.PI * 2.4) * 0.48 : Math.sin(battle.time * 7 + owner.x * 0.02) * 0.08;
    ctx.rotate(noodleSwing);
    ctx.strokeStyle = "#f4da7e";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-6, -8);
    ctx.bezierCurveTo(8, -24, 20, 12, 34, -2);
    ctx.bezierCurveTo(46, -14, 58, 12, 72, -6);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffe9a6";
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.bezierCurveTo(14, -16, 24, 10, 38, 0);
    ctx.stroke();
    ctx.strokeStyle = "#e9c75c";
    ctx.beginPath();
    ctx.moveTo(6, 2);
    ctx.bezierCurveTo(20, -8, 30, 16, 46, 4);
    ctx.stroke();
    if (isSwinging) {
      ctx.strokeStyle = "rgba(255, 242, 181, 0.34)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-18, -6);
      ctx.bezierCurveTo(-2, -20, 18, 18, 44, -2);
      ctx.stroke();
    }
  } else if (weapon === "shield") {
    const shieldAngle = isBlocking(owner) ? 0.46 : 0.08;
    ctx.rotate(shieldAngle);
    ctx.strokeStyle = "#dde9f2";
    ctx.fillStyle = isBlocking(owner) ? "#8ecaf0" : "#8ca9c3";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(10, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(10, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(20, 0);
    ctx.moveTo(10, -10);
    ctx.lineTo(10, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(10, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#edf9ff";
    ctx.fill();
  }

  ctx.restore();
}

function drawRockCracks(fighter) {
  const damageRatio = 1 - fighter.health / MAX_HEALTH;
  if (damageRatio <= 0.12) {
    return;
  }

  const crackCount = damageRatio > 0.75 ? 4 : damageRatio > 0.5 ? 3 : damageRatio > 0.28 ? 2 : 1;
  const crackSets = [
    { x: -8, y: -82, segments: [[0, 0], [-10, 18], [-2, 30], [-16, 44]] },
    { x: 18, y: -70, segments: [[0, 0], [12, 16], [4, 30], [18, 46]] },
    { x: -22, y: -48, segments: [[0, 0], [-6, 14], [-18, 24], [-10, 38]] },
    { x: 10, y: -34, segments: [[0, 0], [8, 12], [-2, 24], [6, 36]] },
  ];

  ctx.save();
  ctx.strokeStyle = "rgba(86, 62, 54, 0.75)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (let i = 0; i < crackCount; i += 1) {
    const crack = crackSets[i];
    ctx.beginPath();
    crack.segments.forEach(([dx, dy], index) => {
      const px = fighter.x + crack.x + dx;
      const py = fighter.y + crack.y + dy;
      if (index === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    });
    ctx.stroke();
  }
  ctx.restore();
}

function traceRockBodyPath(fighter, bodyTop, bodyBottom) {
  ctx.beginPath();
  ctx.moveTo(fighter.x - 44, fighter.y - 22);
  ctx.bezierCurveTo(fighter.x - 62, fighter.y - 74, fighter.x - 46, bodyTop, fighter.x + 2, bodyTop - 8);
  ctx.bezierCurveTo(fighter.x + 52, bodyTop - 2, fighter.x + 62, fighter.y - 84, fighter.x + 46, fighter.y - 22);
  ctx.quadraticCurveTo(fighter.x + 16, bodyBottom + 18, fighter.x - 44, fighter.y - 22);
}

function traceRockLimbPath(fighter, bounce, armLift) {
  ctx.beginPath();
  ctx.moveTo(fighter.x - 20, fighter.y - 72);
  ctx.lineTo(fighter.x - 56, fighter.y - 46 + bounce);
  ctx.moveTo(fighter.x + 18, fighter.y - 72);
  ctx.lineTo(fighter.x + 58, fighter.y - 42 + bounce - armLift);
  ctx.moveTo(fighter.x - 14, fighter.y - 8);
  ctx.lineTo(fighter.x - 34, fighter.y + 36);
  ctx.moveTo(fighter.x + 14, fighter.y - 8);
  ctx.lineTo(fighter.x + 34, fighter.y + 36);
}

function drawRock(fighter) {
  if (fighter.dead) {
    return;
  }

  const bodyTop = fighter.y - 112;
  const bodyBottom = fighter.y - 12;
  const damageRatio = 1 - fighter.health / MAX_HEALTH;
  const angerRatio = clamp((damageRatio - 0.06) / 0.7, 0, 1);
  const dangerRatio = fighter.health < 50 ? 1 - fighter.health / 50 : 0;
  const pulse = 0.5 + 0.5 * Math.sin(battle.time * 11 + (fighter.role === "player" ? 0 : 1.7));
  const bounce = fighter.onGround ? Math.sin(battle.time * 10 + (fighter.role === "player" ? 0 : 1)) * 3 : -12;
  const armLift = fighter.attackState ? 16 : 0;
  ctx.save();

  if (fighter.hitFlash > 0) {
    ctx.globalAlpha = 0.8 + Math.sin(battle.time * 50) * 0.2;
  }

  if (dangerRatio > 0) {
    ctx.save();
    ctx.strokeStyle = `rgba(255, 72, 72, ${0.14 + dangerRatio * 0.14 + pulse * 0.08})`;
    ctx.lineWidth = 12 + pulse * 4;
    ctx.lineCap = "round";
    ctx.shadowColor = `rgba(255, 58, 58, ${0.34 + dangerRatio * 0.26})`;
    ctx.shadowBlur = 18 + pulse * 10;
    traceRockBodyPath(fighter, bodyTop, bodyBottom);
    ctx.stroke();
    ctx.lineWidth = 10 + pulse * 3;
    traceRockLimbPath(fighter, bounce, armLift);
    ctx.stroke();
    ctx.restore();
  }

  ctx.lineWidth = 6;
  ctx.strokeStyle = fighter.tint.outline;
  ctx.fillStyle = fighter.hitFlash > 0 ? "#fff3dd" : fighter.tint.body;

  traceRockBodyPath(fighter, bodyTop, bodyBottom);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(fighter.x - 22, fighter.y - 96);
  ctx.quadraticCurveTo(fighter.x + 2, fighter.y - 112, fighter.x + 26, fighter.y - 90);
  ctx.moveTo(fighter.x - 28, fighter.y - 34);
  ctx.quadraticCurveTo(fighter.x - 6, fighter.y - 18, fighter.x + 18, fighter.y - 28);
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
  ctx.beginPath();
  ctx.arc(fighter.x - 12, fighter.y - 84, 6, 0, Math.PI * 2);
  ctx.arc(fighter.x + 18, fighter.y - 98, 4, 0, Math.PI * 2);
  ctx.arc(fighter.x + 24, fighter.y - 44, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = fighter.tint.limb;
  ctx.lineCap = "round";
  ctx.lineWidth = 10;
  traceRockLimbPath(fighter, bounce, armLift);
  ctx.stroke();

  ctx.fillStyle = fighter.tint.limb;
  [
    [fighter.x - 56, fighter.y - 46 + bounce],
    [fighter.x + 58, fighter.y - 42 + bounce - armLift],
    [fighter.x - 34, fighter.y + 36],
    [fighter.x + 34, fighter.y + 36],
  ].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.beginPath();
  ctx.arc(fighter.x - 14, fighter.y - 76, 6, 0, Math.PI * 2);
  ctx.arc(fighter.x + 14, fighter.y - 76, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = fighter.tint.limb;
  ctx.lineWidth = 2.5 + angerRatio * 0.9;
  ctx.beginPath();
  ctx.moveTo(fighter.x - 20, fighter.y - 92 - angerRatio);
  ctx.quadraticCurveTo(fighter.x - 14, fighter.y - 98 - angerRatio * 5, fighter.x - 8, fighter.y - 92 + angerRatio * 7);
  ctx.moveTo(fighter.x + 8, fighter.y - 92 + angerRatio * 7);
  ctx.quadraticCurveTo(fighter.x + 14, fighter.y - 98 - angerRatio * 5, fighter.x + 20, fighter.y - 92 - angerRatio);
  ctx.stroke();

  drawRockCracks(fighter);

  ctx.strokeStyle = fighter.tint.limb;
  ctx.lineWidth = 4 + angerRatio * 0.7;
  const mouthY = fighter.y - 52 + angerRatio * 4;
  const mouthCurve = 10 - angerRatio * 20;
  ctx.beginPath();
  ctx.moveTo(fighter.x - 14, mouthY);
  ctx.quadraticCurveTo(fighter.x, mouthY + mouthCurve, fighter.x + 14, mouthY);
  ctx.stroke();

  ctx.fillStyle = dangerRatio > 0
    ? `rgba(255, 116, 116, ${0.18 + pulse * 0.12})`
    : fighter.tint.blush;
  ctx.beginPath();
  ctx.arc(fighter.x - 26, fighter.y - 56, 7, 0, Math.PI * 2);
  ctx.arc(fighter.x + 26, fighter.y - 56, 7, 0, Math.PI * 2);
  ctx.fill();

  if (isBlocking(fighter)) {
    ctx.strokeStyle = "rgba(155, 224, 255, 0.72)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(fighter.x, fighter.y - 66, 76, -0.9, 0.9);
    ctx.stroke();
  }

  drawWeapon(fighter);
  ctx.restore();
}

function getMeleeVisualState(effect) {
  const safeWindup = Math.max(effect.windup, 0.001);
  const activeEnd = effect.windup + effect.activeFor;
  if (effect.age < effect.windup) {
    return {
      phase: "windup",
      amount: clamp(effect.age / safeWindup, 0, 1),
      opacity: 0.9,
    };
  }

  if (effect.age < activeEnd) {
    return {
      phase: "active",
      amount: clamp((effect.age - effect.windup) / effect.activeFor, 0, 1),
      opacity: 1,
    };
  }

  const fadeAmount = clamp((effect.age - activeEnd) / effect.fadeFor, 0, 1);
  if (fadeAmount < 1) {
    return {
      phase: "fade",
      amount: 1,
      opacity: 1 - fadeAmount,
    };
  }

  return null;
}

function drawMeleeImpactBurst(effect, colorA, colorB) {
  if (!effect.hit) {
    return;
  }

  const activeEnd = effect.windup + effect.activeFor;
  const burstAlpha = clamp(1 - Math.max(0, effect.age - activeEnd) / Math.max(effect.fadeFor, 0.001), 0, 1);
  if (burstAlpha <= 0) {
    return;
  }

  const burstX = effect.target.x - effect.owner.facing * 26;
  const burstY = effect.target.y - 78;
  ctx.save();
  ctx.globalAlpha = 0.8 * burstAlpha;
  ctx.translate(burstX, burstY);
  ctx.strokeStyle = colorA;
  ctx.fillStyle = colorB;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let ray = 0; ray < 6; ray += 1) {
    const angle = (Math.PI * 2 * ray) / 6 + 0.2;
    const inner = 10;
    const outer = ray % 2 === 0 ? 34 : 22;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    ctx.stroke();
  }
  ctx.rotate(0.2);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(10, 0);
  ctx.lineTo(0, 14);
  ctx.lineTo(-10, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSwordSwingTrail(effect, palette) {
  const visual = getMeleeVisualState(effect);
  if (!visual) {
    return;
  }

  const source = effect.owner;
  ctx.save();
  ctx.translate(source.x + source.facing * 34, source.y - 88);
  ctx.scale(source.facing, 1);

  if (visual.phase === "windup") {
    ctx.strokeStyle = `rgba(${palette.outer}, ${0.18 + visual.amount * 0.24})`;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let mark = 0; mark < 3; mark += 1) {
      ctx.beginPath();
      ctx.arc(0, 0, effect.range * (0.2 + mark * 0.08), -2.1 + mark * 0.1, -1.55 + mark * 0.12);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  const tipAngle = -0.98 + visual.amount * 1.62;
  const tailAngle = tipAngle - (effect.type === "perfect-slice" ? 1.02 : 1.16);
  const radius = effect.range * (effect.type === "perfect-slice" ? 0.58 : 0.54);
  const alpha = visual.opacity;

  ctx.lineCap = "round";
  ctx.strokeStyle = `rgba(${palette.outer}, ${0.28 * alpha})`;
  ctx.lineWidth = effect.type === "perfect-slice" ? 26 : 22;
  ctx.beginPath();
  ctx.arc(0, 0, radius, tailAngle, tipAngle);
  ctx.stroke();

  ctx.strokeStyle = `rgba(${palette.inner}, ${0.72 * alpha})`;
  ctx.lineWidth = effect.type === "perfect-slice" ? 13 : 11;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 8, tailAngle + 0.05, tipAngle - 0.02);
  ctx.stroke();

  ctx.strokeStyle = `rgba(${palette.accent}, ${0.82 * alpha})`;
  ctx.lineWidth = effect.type === "perfect-slice" ? 5 : 4;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 16, tailAngle + 0.1, tipAngle - 0.06);
  ctx.stroke();

  ctx.strokeStyle = `rgba(${palette.inner}, ${0.44 * alpha})`;
  ctx.lineWidth = 3;
  for (let scratch = 0; scratch < 3; scratch += 1) {
    const lineAngle = tipAngle - 0.18 - scratch * 0.12;
    const startRadius = radius * (0.58 + scratch * 0.08);
    const endRadius = startRadius + 26;
    ctx.beginPath();
    ctx.moveTo(Math.cos(lineAngle) * startRadius, Math.sin(lineAngle) * startRadius);
    ctx.lineTo(Math.cos(lineAngle) * endRadius, Math.sin(lineAngle) * endRadius);
    ctx.stroke();
  }

  ctx.restore();
  drawMeleeImpactBurst(effect, `rgba(${palette.accent}, ${0.95 * alpha})`, `rgba(${palette.inner}, ${0.88 * alpha})`);
}

function drawPixelSwingTrail(effect) {
  const visual = getMeleeVisualState(effect);
  if (!visual) {
    return;
  }

  const source = effect.owner;
  ctx.save();
  ctx.translate(source.x + source.facing * 30, source.y - 88);
  ctx.scale(source.facing, 1);

  if (visual.phase === "windup") {
    ctx.fillStyle = `rgba(138, 114, 255, ${0.16 + visual.amount * 0.18})`;
    ctx.fillRect(-18, -24, 16, 16);
    ctx.fillRect(-4, -12, 12, 12);
    ctx.fillRect(8, -2, 8, 8);
    ctx.restore();
    return;
  }

  const alpha = visual.opacity;
  const reach = 18 + effect.range * 0.56;
  for (let block = 0; block < 5; block += 1) {
    const mix = block / 4;
    const size = 24 - block * 3.5;
    const px = 10 + reach * (0.12 + mix * 0.62);
    const py = -32 + mix * 40;
    ctx.fillStyle = `rgba(${block < 2 ? "133, 104, 255" : "105, 61, 255"}, ${0.22 + (0.52 - mix * 0.18) * alpha})`;
    ctx.fillRect(px, py, size, size);
    ctx.strokeStyle = `rgba(215, 205, 255, ${0.4 * alpha})`;
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, size, size);
  }

  ctx.fillStyle = `rgba(210, 201, 255, ${0.62 * alpha})`;
  ctx.beginPath();
  ctx.moveTo(18, -22);
  ctx.lineTo(60, -6);
  ctx.lineTo(112, 42);
  ctx.lineTo(80, 52);
  ctx.lineTo(28, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  drawMeleeImpactBurst(effect, `rgba(166, 146, 255, ${0.92 * alpha})`, `rgba(235, 229, 255, ${0.82 * alpha})`);
}

function drawNoodleSwingTrail(effect) {
  const visual = getMeleeVisualState(effect);
  if (!visual) {
    return;
  }

  const source = effect.owner;
  ctx.save();
  ctx.translate(source.x + source.facing * 26, source.y - 84);
  ctx.scale(source.facing, 1);

  if (visual.phase === "windup") {
    ctx.strokeStyle = `rgba(255, 235, 163, ${0.18 + visual.amount * 0.2})`;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-16, -8);
    ctx.bezierCurveTo(-6, -20, 8, 8, 20, -6);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const alpha = visual.opacity;
  const reach = 24 + effect.range * 0.66;
  const curl = Math.sin(visual.amount * Math.PI * 2.2) * 16;
  const strands = [
    { color: `rgba(255, 240, 173, ${0.56 * alpha})`, width: 8, shift: -10 },
    { color: `rgba(245, 219, 123, ${0.78 * alpha})`, width: 5.5, shift: 0 },
    { color: `rgba(255, 250, 205, ${0.62 * alpha})`, width: 3, shift: 10 },
  ];

  strands.forEach((strand, index) => {
    ctx.strokeStyle = strand.color;
    ctx.lineWidth = strand.width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-10, -8 + index * 4);
    ctx.bezierCurveTo(reach * 0.22, -34 + strand.shift, reach * 0.56, 26 - strand.shift * 0.3, reach, -6 + curl + strand.shift * 0.18);
    ctx.stroke();
  });

  ctx.fillStyle = `rgba(255, 247, 199, ${0.52 * alpha})`;
  ctx.beginPath();
  ctx.arc(reach + 2, -4 + curl, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  drawMeleeImpactBurst(effect, `rgba(245, 222, 124, ${0.88 * alpha})`, `rgba(255, 247, 203, ${0.8 * alpha})`);
}

function drawMeleeTrail(effect) {
  if (effect.weaponId === "wooden-sword") {
    drawSwordSwingTrail(effect, {
      outer: "255, 213, 156",
      inner: "255, 243, 215",
      accent: "255, 179, 104",
    });
    return;
  }

  if (effect.weaponId === "master-blade") {
    drawSwordSwingTrail(effect, {
      outer: "182, 238, 255",
      inner: "248, 254, 255",
      accent: "121, 221, 255",
    });
    return;
  }

  if (effect.weaponId === "pixel") {
    drawPixelSwingTrail(effect);
    return;
  }

  if (effect.weaponId === "spaghetti-noodle") {
    drawNoodleSwingTrail(effect);
  }
}

function drawAttacks() {
  battle.effects.forEach((effect) => {
    if (effect.kind === "melee") {
      drawMeleeTrail(effect);
    }

    if (effect.kind === "pixel-drop") {
      ctx.save();
      ctx.fillStyle = "rgba(64, 24, 106, 0.3)";
      ctx.beginPath();
      ctx.ellipse(effect.x, ARENA.groundY + 10, 54, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      if (effect.timer >= effect.delay) {
        ctx.fillStyle = "#6f42ff";
        ctx.fillRect(effect.x - effect.width * 0.5, effect.y - effect.height * 0.5, effect.width, effect.height);
      } else {
        ctx.strokeStyle = "#6f42ff";
        ctx.lineWidth = 5;
        ctx.strokeRect(effect.x - effect.width * 0.5, 84, effect.width, effect.height);
      }
      ctx.restore();
    }

    if (effect.kind === "crumble") {
      ctx.save();
      ctx.globalAlpha = Math.max(0, effect.life);
      ctx.translate(effect.x, effect.y);
      ctx.rotate(effect.rotation);
      ctx.fillStyle = effect.color;
      ctx.strokeStyle = effect.outline;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-effect.radius, -effect.radius * 0.2);
      ctx.lineTo(-effect.radius * 0.2, -effect.radius);
      ctx.lineTo(effect.radius, -effect.radius * 0.4);
      ctx.lineTo(effect.radius * 0.4, effect.radius);
      ctx.lineTo(-effect.radius * 0.8, effect.radius * 0.7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  });

  battle.projectiles.forEach((projectile) => {
    ctx.save();
    ctx.translate(projectile.x, projectile.y);
    ctx.rotate(projectile.age * 10);
    if (projectile.kind === "dumpling") {
      ctx.fillStyle = "#f4d7a6";
      ctx.strokeStyle = "#ca8758";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, projectile.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-12, -4);
      ctx.quadraticCurveTo(0, -18, 12, -4);
      ctx.stroke();
    } else if (projectile.kind === "spaghetti") {
      ctx.strokeStyle = "#f7df87";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-18, -2);
      ctx.bezierCurveTo(-8, -14, 2, 10, 12, -4);
      ctx.bezierCurveTo(18, -10, 24, 8, 30, -2);
      ctx.stroke();
    } else if (projectile.kind === "shield") {
      ctx.strokeStyle = "#e1eef7";
      ctx.fillStyle = "#83a3c2";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(0, 0, projectile.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(10, 0);
      ctx.moveTo(0, -10);
      ctx.lineTo(0, 10);
      ctx.stroke();
    }
    ctx.restore();
  });
}

function drawFloatingTexts() {
  battle.floatingTexts.forEach((item) => {
    ctx.save();
    ctx.globalAlpha = clamp(item.life, 0, 1);
    ctx.fillStyle = item.color;
    ctx.font = "bold 24px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillText(item.text, item.x, item.y);
    ctx.restore();
  });
}

function drawBattle() {
  drawBackground();

  if (!battle) {
    return;
  }

  const dustGradient = ctx.createLinearGradient(0, 520, 0, ARENA.height);
  dustGradient.addColorStop(0, "rgba(255, 223, 170, 0)");
  dustGradient.addColorStop(1, "rgba(112, 52, 24, 0.34)");
  ctx.fillStyle = dustGradient;
  ctx.fillRect(0, 520, ARENA.width, 200);

  drawPlatforms();
  drawAttacks();
  drawRock(battle.player);
  drawRock(battle.enemy);
  drawFloatingTexts();
}

function loop(time) {
  const dt = Math.min(0.033, (time - lastFrameTime) / 1000 || 0.016);
  lastFrameTime = time;

  if (activeScreen === "battle") {
    updateBattle(dt);
  }

  drawBattle();
  requestAnimationFrame(loop);
}

function handleKeyboard(event, isDown) {
  const key = event.key.toLowerCase();
  if (isDown) {
    unlockAudio();
  }
  if (key === "arrowleft") {
    input.left = isDown;
    event.preventDefault();
  } else if (key === "arrowright") {
    input.right = isDown;
    event.preventDefault();
  } else if (isDown && key === " ") {
    queueAction("jump");
    event.preventDefault();
  } else if (isDown && key === "q") {
    queueAction("swing");
    event.preventDefault();
  } else if (isDown && key === "w") {
    queueAction("ability");
    event.preventDefault();
  }
}

function setJoystickFromEvent(event) {
  const rect = elements.joystickPad.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const dx = event.clientX - centerX;
  const dy = event.clientY - centerY;
  const maxDistance = rect.width * 0.28;
  const distance = Math.hypot(dx, dy);
  const ratio = distance > maxDistance ? maxDistance / distance : 1;
  const limitedX = dx * ratio;
  const limitedY = dy * ratio;
  input.joystickX = clamp(limitedX / maxDistance, -1, 1);
  elements.joystickThumb.style.transform = `translate(${limitedX}px, ${limitedY}px)`;
}

function resetJoystick() {
  input.joystickPointerId = null;
  input.joystickX = 0;
  elements.joystickThumb.style.transform = "translate(0px, 0px)";
}

function bindEvents() {
  elements.playButton.addEventListener("click", () => {
    playSound("menu-confirm");
    startBattle();
  });
  elements.openWeaponsButton.addEventListener("click", () => {
    playSound("menu-move");
    showScreen("weapons");
  });
  elements.backToMenuButton.addEventListener("click", () => {
    playSound("menu-move");
    showScreen("menu");
  });
  elements.rematchButton.addEventListener("click", () => {
    playSound("menu-confirm");
    startBattle();
  });
  elements.returnToMenuButton.addEventListener("click", () => {
    playSound("menu-move");
    returnToMenu();
  });

  elements.jumpButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    unlockAudio();
    queueAction("jump");
  });
  elements.swingButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    unlockAudio();
    queueAction("swing");
  });
  elements.abilityButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    unlockAudio();
    queueAction("ability");
  });

  elements.joystickPad.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    input.joystickPointerId = event.pointerId;
    elements.joystickPad.setPointerCapture(event.pointerId);
    setJoystickFromEvent(event);
  });

  elements.joystickPad.addEventListener("pointermove", (event) => {
    if (event.pointerId !== input.joystickPointerId) {
      return;
    }
    setJoystickFromEvent(event);
  });

  ["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => {
    elements.joystickPad.addEventListener(type, (event) => {
      if (type !== "lostpointercapture" && event.pointerId !== input.joystickPointerId) {
        return;
      }
      resetJoystick();
    });
  });

  window.addEventListener("keydown", (event) => handleKeyboard(event, true));
  window.addEventListener("keyup", (event) => handleKeyboard(event, false));
  window.addEventListener("pointerdown", unlockAudio, { passive: true });
}

renderWeaponCards();
updateMenuSelection();
bindEvents();
showScreen("menu");
drawBattle();
requestAnimationFrame(loop);
