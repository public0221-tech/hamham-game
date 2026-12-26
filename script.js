
let hunger = 75;
let mood = 80;
let energy = 90;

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
  if (hunger >= 100) {
    showMessage('しおはおなかいっぱいみたい！');
    return;
  }

  hunger = Math.min(100, hunger + 20);
  mood = Math.min(100, mood + 5);

  const shio = document.getElementById('shio');

  // 食べるアニメーション
  clearTimeout(eatTimer);
  shio.classList.remove('eating');

  void shio.offsetWidth;

  shio.classList.add('eating');

  eatTimer = setTimeout(() => {
    shio.classList.remove('eating');
  }, 2000);

  showMessage('もぐもぐ……おいしい！🥕🐹');

  updateStatus();
}

let happyTimer = null;
 
function pet() {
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