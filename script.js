
let hunger = 75;
let mood = 80;
let energy = 90;
let isSleeping = false;
let sleepTimer = null;

function updateStatus() {
  document.getElementById('hunger-bar').style.width = hunger + '%';
  document.getElementById('mood-bar').style.width = mood + '%';
  document.getElementById('energy-bar').style.width = energy + '%';

  document.getElementById('hunger-text').textContent = hunger + '%';
  document.getElementById('mood-text').textContent = mood + '%';
  document.getElementById('energy-text').textContent = energy + '%';
}

function showMessage(message) {
  document.getElementById('message').textContent = message;
}

let eatTimer = null;

function feed() {
  coins += 5;
document.getElementById("coins").textContent = coins;
saveShopData();
  if (isSleeping) {
  showMessage('しおは眠っているよ💤');
  return;
}
  if (hunger >= 100) {
    showMessage('しおはおなかいっぱいみたい！🐹');
    return;
  }

  if (energy <= 0) {
    showMessage('しおは疲れていて、ごはんを食べる元気がないよ……');
    return;
  }

  hunger = Math.min(100, hunger + 20);
  mood = Math.min(100, mood + 5);

  showMessage('もぐもぐ……！おいしいごはんだ！🥕🐹');

  updateStatus();
  saveGame();
}

let happyTimer = null;
 
function pet() {
  if (isSleeping) {
  showMessage('しおは眠っているよ💤');
  return;
}
  mood = Math.min(100, mood + 15);

  const shio = document.getElementById('shio');

  // 喜ぶアニメーションを再生
  clearTimeout(happyTimer);
  shio.classList.remove('happy');

  // アニメーションを最初から再生する
  void shio.offsetWidth;

  shio.classList.add('happy');

  // 1.5秒後にアニメーションを終了
  happyTimer = setTimeout(() => {
    shio.classList.remove('happy');
  }, 1500);

  showMessage('えへへ！もっとなでて〜！❤️🐹');

  updateStatus();
}

function play() {
  if (isSleeping) {
  showMessage('しおは眠っているよ💤');
  return;
}
  if (energy < 15) {
    showMessage('しおは疲れているみたい。休ませてあげよう！');
    return;
  }

  mood = Math.min(100, mood + 15);
  energy = Math.max(0, energy - 15);
  hunger = Math.max(0, hunger - 5);

  showMessage('しおと楽しく遊んだよ！🎾');
  updateStatus();
}

function resetGame() {
  hunger = 75;
  mood = 80;
  energy = 90;

  showMessage('こんにちは！ぼくは「しお」だよ！');
  updateStatus();
}

updateStatus();

let shioPosition = 50;
let moveTimer = null;

function updatePosition() {
  const shio = document.getElementById('shio');
  shio.style.left = shioPosition + '%';
}

function moveRight() {
  if (isSleeping) {
    showMessage('しおは眠っているよ💤');
    return;
  }

  clearInterval(moveTimer);

  const shio = document.getElementById('shio');
  shio.classList.add('walking');

  moveTimer = setInterval(() => {
    shioPosition += 2;

    if (shioPosition >= 95) {
      shioPosition = 95;
      stopMove();
      return;
    }

    updatePosition();
  }, 100);

  showMessage('しおが右に歩いているよ！🐹');
}

function moveLeft() {
  if (isSleeping) {
    showMessage('しおは眠っているよ💤');
    return;
  }

  clearInterval(moveTimer);

  const shio = document.getElementById('shio');
  shio.classList.add('walking');

  moveTimer = setInterval(() => {
    shioPosition -= 2;

    if (shioPosition <= 5) {
      shioPosition = 5;
      stopMove();
      return;
    }

    updatePosition();
  }, 100);

  showMessage('しおが左に歩いているよ！🐹');
}

function stopMove() {
  clearInterval(moveTimer);
  moveTimer = null;

  const shio = document.getElementById('shio');
  shio.classList.remove('walking');

  showMessage('しおが立ち止まったよ！');
}

let gameTime = 0;

setInterval(() => {
  gameTime++;

  // 30秒ごとにおなかが減る
  if (gameTime % 30 === 0) {
    hunger = Math.max(0, hunger - 1);
  }

  // 60秒ごとに元気が減る
  if (gameTime % 60 === 0) {
    energy = Math.max(0, energy - 1);
  }

  updateStatus();
  saveGame();

}, 1000);
// ゲームの状態を保存
function saveGame() {
  const saveData = {
    hunger: hunger,
    mood: mood,
    energy: energy,
    saveTime: Date.now()
  };

  localStorage.setItem('shioSaveData', JSON.stringify(saveData));
}
// 保存したゲームデータを読み込む
function loadGame() {
  const savedData = localStorage.getItem('shioSaveData');

  if (savedData) {
    const data = JSON.parse(savedData);

    hunger = data.hunger;
    mood = data.mood;
    energy = data.energy;

    showMessage('おかえり！しおだよ！🐹');
    updateStatus();
  }
}

// ゲーム起動時に読み込む
loadGame();
calculateOfflineTime();
updateStatus();
checkShioCondition();
// ゲームを閉じていた時間を計算する
function calculateOfflineTime() {
  const savedData = localStorage.getItem('shioSaveData');

  if (!savedData) return;

  const data = JSON.parse(savedData);

  const now = Date.now();
  const elapsedSeconds = Math.floor(
    (now - data.saveTime) / 1000
  );

  // 30秒ごとにおなかが1減る
  const hungerLoss = Math.floor(elapsedSeconds / 30);

  hunger = Math.max(0, hunger - hungerLoss);
}
// しおの状態に合わせてメッセージを変える
function checkShioCondition() {
  if (hunger <= 20) {
    showMessage('おなかすいたよ〜！ごはんちょうだい！🐹');
  } else if (mood <= 20) {
    showMessage('ちょっと寂しいな……なでてほしいな❤️');
  } else if (energy <= 20) {
    showMessage('ねむくなってきたよ……💤');
  } else {
    showMessage('今日も元気いっぱいだよ！🐹');
  }
}
// しおが眠る機能
function sleepShio() {
  if (isSleeping) {
    showMessage('しおはまだ眠っているよ💤');
    return;
  }

  isSleeping = true;

  stopMove();

  const shio = document.getElementById('shio');
  shio.classList.add('sleeping');

  showMessage('すやすや……しおは眠っているよ💤');

  // 10秒間眠る
  sleepTimer = setTimeout(() => {
    isSleeping = false;

    shio.classList.remove('sleeping');

    energy = Math.min(100, energy + 30);
    hunger = Math.max(0, hunger - 2);

    showMessage('しおがお目覚め！元気になったよ！🐹');
    updateStatus();
    saveGame();

  }, 10000);
}
// 回し車で遊ぶ
let wheelTimer = null;

function runWheel() {
  const wheel = document.getElementById("wheel");

  if (!wheel) return;

  wheel.classList.add("running");
  document.getElementById("shio").classList.add("running");
  document.getElementById("wheel-message").textContent = "たのしい！🐹";

  // 元気を回復
  energy = Math.min(100, energy + 5);
  hunger = Math.max(0, hunger - 3);
  updateStatus();

  clearTimeout(wheelTimer);

  wheelTimer = setTimeout(() => {
    wheel.classList.remove("running");
    document.getElementById("shio").classList.remove("running");
    document.getElementById("wheel-message").textContent = "";
    wheelTimer = null;
  }, 5000);
}
// おやつショップ
// ショップのデータを読み込む
const savedCoins = localStorage.getItem("coins");

let coins = savedCoins === null ? 100 : Number(savedCoins);
let seedCount = Number(localStorage.getItem("seedCount")) || 0;
let broccoliCount = Number(localStorage.getItem("broccoliCount")) || 0;

function buySnack(type) {
  if (type === "seed") {
    if (coins < 10) {
      alert("コインが足りないよ！");
      return;
    }

    coins -= 10;
seedCount++;
alert("ひまわりの種を買ったよ！🌻");
document.getElementById("seed-count").textContent = seedCount;
  }

  if (type === "broccoli") {
    if (coins < 20) {
      alert("コインが足りないよ！");
      return;
    }

    coins -= 20;
broccoliCount++;
alert("ブロッコリーを買ったよ！🥦");
document.getElementById("broccoli-count").textContent = broccoliCount;
  }

  document.getElementById("coins").textContent = coins;
  saveShopData();
}
// しおにおやつをあげる
function giveSnack(type) {

  if (type === "seed") {
    if (seedCount <= 0) {
      alert("ひまわりの種を持っていないよ！");
      return;
    }

    seedCount--;
    hunger = Math.min(100, hunger + 10);

    alert("しおがひまわりの種を食べたよ！🌻");
  }

  if (type === "broccoli") {
    if (broccoliCount <= 0) {
      alert("ブロッコリーを持っていないよ！");
      return;
    }

    broccoliCount--;
    hunger = Math.min(100, hunger + 15);

    alert("しおがブロッコリーを食べたよ！🥦");
  }

  document.getElementById("seed-count").textContent = seedCount;
  document.getElementById("broccoli-count").textContent = broccoliCount;

  updateStatus();
  saveShopData();
}
// ショップのデータを保存
function saveShopData() {
  localStorage.setItem("coins", coins);
  localStorage.setItem("seedCount", seedCount);
  localStorage.setItem("broccoliCount", broccoliCount);
}
// 保存したショップデータを画面に表示
document.getElementById("coins").textContent = coins;
document.getElementById("seed-count").textContent = seedCount;
document.getElementById("broccoli-count").textContent = broccoliCount;

// コインを獲得する
function earnCoins() {
  coins += 5;

  document.getElementById("coins").textContent = coins;

  saveShopData();

  alert("5コイン獲得したよ！🪙");
}