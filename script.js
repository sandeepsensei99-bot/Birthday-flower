/* =====================================================
   BIRTHDAYOS — FLOWER 🌸
   COMPLETE SCRIPT
===================================================== */


/* =====================================================
   BIRTHDAY MESSAGES
===================================================== */

const birthdayMessage =
  "Happy Birthday, Flower 🌸 " +
  "Wherever we are in life, no matter how much things change " +
  "or how far life takes us, I hope we always remember the " +
  "friendship and the memories we made along the way. " +
  "Some people become a part of your life for a reason, " +
  "and I'm genuinely glad I got to know you. " +
  "I hope this new chapter brings you happiness, success, " +
  "peace, and countless moments that make you smile. " +
  "Keep chasing your dreams, keep being the person you are, " +
  "and never forget how special your journey is. " +
  "Happy Birthday once again, Flower 🌸🎂 " +
  "Here's to more laughs, more memories, and hopefully " +
  "many more years of friendship. 💙✨";


const finalText =
  "And before this little surprise ends... 🌸 " +
  "I just want to say thank you for being such a good friend. " +
  "Life is going to change, we'll meet different people, " +
  "follow different dreams, and make our own journeys. " +
  "But I'll always be glad that somewhere along the way, " +
  "our paths crossed. 💙 " +
  "So keep smiling, keep growing, and keep chasing " +
  "whatever makes you happy. ✨ " +
  "This little birthday surprise was just my way of saying " +
  "that your friendship means a lot. " +
  "Now enjoy your cake! 😂🎂🌸 " +
  "Happy Birthday, Flower! 💙✨";


/* =====================================================
   GET ELEMENTS
===================================================== */

const stage1 = document.getElementById("stage1");
const stage2 = document.getElementById("stage2");
const stage3 = document.getElementById("stage3");
const stage4 = document.getElementById("stage4");
const stage5 = document.getElementById("stage5");
const stage6 = document.getElementById("stage6");
const stage7 = document.getElementById("stage7");

const consoleOutput =
  document.getElementById("consoleOutput");

const startBtn =
  document.getElementById("startBtn");

const targetColor =
  document.getElementById("targetColor");

const balloonScore =
  document.getElementById("balloonScore");

const balloonFeedback =
  document.getElementById("balloonFeedback");

const balloonArea =
  document.getElementById("balloonArea");

const envelope =
  document.getElementById("envelope");

const openEnvelopeBtn =
  document.getElementById("openEnvelopeBtn");

const heartScore =
  document.getElementById("heartScore");

const heartTimer =
  document.getElementById("heartTimer");

const heartArea =
  document.getElementById("heartArea");

const heartMessage =
  document.getElementById("heartMessage");

const gift =
  document.getElementById("gift");

const giftMessage =
  document.getElementById("giftMessage");

const cake =
  document.getElementById("cake");

const flame =
  document.getElementById("flame");

const cakeInstruction =
  document.getElementById("cakeInstruction");

const blowBtn =
  document.getElementById("blowBtn");

const fireworks =
  document.getElementById("fireworks");

const confetti =
  document.getElementById("confetti");

const finalMessageBox =
  document.getElementById("finalMessageBox");

const replayBtn =
  document.getElementById("replayBtn");

const music =
  document.getElementById("birthdayMusic");


/* =====================================================
   STAGES
===================================================== */

const stages = [
  stage1,
  stage2,
  stage3,
  stage4,
  stage5,
  stage6,
  stage7
];


function showStage(number) {

  stages.forEach((stage, index) => {

    if (stage) {

      stage.classList.toggle(
        "active",
        index === number - 1
      );

    }

  });

}


/* =====================================================
   TERMINAL
===================================================== */

const consoleLines = [

  "> Booting BirthdayOS...",

  "> Initializing happiness module...",

  "> Loading friendship memories...",

  "> Checking cake systems...",

  "> Preparing balloons...",

  "> Preparing fireworks...",

  "> Preparing one special birthday...",

  "",

  "SYSTEM STATUS: READY ✓",

  "",

  "Birthday subject: FLOWER 🌸",

  "Mission: MAKE HER SMILE",

  "",

  "> Click START to begin..."

];


function runTerminal() {

  consoleOutput.textContent = "";

  let index = 0;


  function nextLine() {

    if (index >= consoleLines.length) {
      return;
    }


    consoleOutput.textContent +=
      consoleLines[index] + "\n";


    index++;


    setTimeout(
      nextLine,
      150
    );

  }


  nextLine();

}


runTerminal();


/* =====================================================
   MUSIC
===================================================== */

function startMusic() {

  if (!music) {
    return;
  }


  music.volume = 0.5;


  music.play()
    .catch(() => {
      console.log(
        "Music could not start automatically."
      );
    });

}


/* =====================================================
   START
===================================================== */

startBtn.addEventListener(
  "click",
  () => {

    startMusic();

    showStage(2);

    startBalloonGame();

  }
);


/* =====================================================
   BALLOON GAME
===================================================== */

const balloonColors = [
  "pink",
  "blue",
  "yellow",
  "purple",
  "green"
];


let balloonTarget = "yellow";

let balloonPoints = 0;

const balloonGoal = 8;

let balloonRunning = false;

let balloonRoundTimer = null;


/* =====================================================
   START BALLOON GAME
===================================================== */

function startBalloonGame() {

  balloonArea.innerHTML = "";

  balloonPoints = 0;

  balloonRunning = true;


  clearTimeout(
    balloonRoundTimer
  );


  balloonTarget =
    balloonColors[
      Math.floor(
        Math.random() *
        balloonColors.length
      )
    ];


  balloonScore.textContent = "0";


  targetColor.textContent =
    "POP ONLY: " +
    balloonTarget.toUpperCase();


  balloonFeedback.textContent =
    "Find the correct balloons! 🎈";


  createBalloonRound();

}


/* =====================================================
   CREATE BALLOON ROUND
===================================================== */

function createBalloonRound() {

  if (!balloonRunning) {
    return;
  }


  const correctCount = 3;

  const fakeCount = 7;

  const balloons = [];


  /* CORRECT */

  for (
    let i = 0;
    i < correctCount;
    i++
  ) {

    balloons.push({
      color: balloonTarget,
      correct: true
    });

  }


  /* FAKE */

  for (
    let i = 0;
    i < fakeCount;
    i++
  ) {

    let fakeColor;


    do {

      fakeColor =
        balloonColors[
          Math.floor(
            Math.random() *
            balloonColors.length
          )
        ];

    } while (
      fakeColor === balloonTarget
    );


    balloons.push({
      color: fakeColor,
      correct: false
    });

  }


  /* SHUFFLE */

  balloons.sort(
    () => Math.random() - 0.5
  );


  /* CREATE */

  balloons.forEach(
    data => {

      createBalloon(
        data.color,
        data.correct
      );

    }
  );


  balloonFeedback.textContent =
    "POP ONLY " +
    balloonTarget.toUpperCase() +
    "! 🎈";


  clearTimeout(
    balloonRoundTimer
  );


  balloonRoundTimer =
    setTimeout(
      () => {

        if (balloonRunning) {
          createBalloonRound();
        }

      },
      3500
    );

}


/* =====================================================
   CREATE BALLOON
===================================================== */

function createBalloon(
  color,
  correct
) {

  if (!balloonRunning) {
    return;
  }


  const balloon =
    document.createElement("div");


  balloon.className =
    "balloon " + color;


  balloon.dataset.color =
    color;


  balloon.dataset.correct =
    correct;


  const maxX =
    Math.max(
      10,
      balloonArea.clientWidth - 60
    );


  balloon.style.left =
    10 +
    Math.random() * maxX +
    "px";


  balloon.style.top =
    "-70px";


  balloon.style.animationDuration =
    (14 + Math.random() * 4) +
    "s";


  balloon.addEventListener(
    "click",
    () => {

      if (!balloonRunning) {
        return;
      }


      /* CORRECT */

      if (
        balloon.dataset.correct ===
        "true"
      ) {

        balloonPoints++;


        balloonScore.textContent =
          balloonPoints;


        balloon.classList.add(
          "pop"
        );


        balloonFeedback.textContent =
          "YES! 🎈💥";


        setTimeout(
          () => {

            balloon.remove();


            if (
              balloonPoints >=
              balloonGoal
            ) {

              finishBalloonGame();

            } else {

              const remainingCorrect =
                balloonArea.querySelectorAll(
                  '.balloon[data-correct="true"]'
                );


              if (
                remainingCorrect.length === 0 &&
                balloonRunning
              ) {

                createBalloonRound();

              }

            }

          },
          300
        );

      }


      /* WRONG */

      else {

        balloon.classList.add(
          "wrong"
        );


        balloonFeedback.textContent =
          "Wrong balloon! 😆";


        setTimeout(
          () => {

            balloon.classList.remove(
              "wrong"
            );

          },
          300
        );

      }

    }
  );


  balloonArea.appendChild(
    balloon
  );


  setTimeout(
    () => {

      if (balloon.parentNode) {
        balloon.remove();
      }

    },
    20000
  );

}


/* =====================================================
   FINISH BALLOON GAME
===================================================== */

function finishBalloonGame() {

  if (!balloonRunning) {
    return;
  }


  balloonRunning = false;


  clearTimeout(
    balloonRoundTimer
  );


  balloonArea.innerHTML = "";


  balloonFeedback.textContent =
    "You got them all! 🎈✨";


  setTimeout(
    () => {

      showStage(3);

    },
    1200
  );

}


/* =====================================================
   ENVELOPE
===================================================== */

openEnvelopeBtn.addEventListener(
  "click",
  () => {

    envelope.classList.add(
      "open"
    );


    openEnvelopeBtn.disabled =
      true;


    setTimeout(
      () => {

        showStage(4);

        startHeartGame();

      },
      3000
    );

  }
);


/* =====================================================
   HEART GAME
===================================================== */

let heartPoints = 0;

let heartTime = 20;

let heartInterval = null;

let heartRunning = false;

let heartRoundTimer = null;


const MAIN_HEART = "❤️";


const FAKE_HEARTS = [
  "💙",
  "💜",
  "💛",
  "💚",
  "🧡",
  "🤍",
  "🩷"
];


/* =====================================================
   START HEART GAME
===================================================== */

function startHeartGame() {

  heartArea.innerHTML = "";

  heartPoints = 0;

  heartTime = 20;

  heartRunning = true;


  heartScore.textContent =
    "0";


  heartTimer.textContent =
    heartTime;


  heartMessage.textContent =
    "Catch the ❤️ hearts!";


  clearInterval(
    heartInterval
  );


  clearTimeout(
    heartRoundTimer
  );


  createHeartRound();


  heartInterval =
    setInterval(
      () => {

        if (!heartRunning) {
          return;
        }


        heartTime--;


        if (heartTime < 0) {
          heartTime = 0;
        }


        heartTimer.textContent =
          heartTime;


        if (heartTime === 0) {
          finishHeartGame();
        }

      },
      1000
    );

}


/* =====================================================
   CREATE HEART ROUND
===================================================== */

function createHeartRound() {

  if (!heartRunning) {
    return;
  }


  heartArea.innerHTML = "";


  const mainCount =
    Math.floor(
      Math.random() * 2
    ) + 3;


  const fakeCount =
    Math.floor(
      Math.random() * 3
    ) + 6;


  const hearts = [];


  /* MAIN HEARTS */

  for (
    let i = 0;
    i < mainCount;
    i++
  ) {

    hearts.push({
      emoji: MAIN_HEART,
      correct: true
    });

  }


  /* FAKE HEARTS */

  for (
    let i = 0;
    i < fakeCount;
    i++
  ) {

    const fake =
      FAKE_HEARTS[
        Math.floor(
          Math.random() *
          FAKE_HEARTS.length
        )
      ];


    hearts.push({
      emoji: fake,
      correct: false
    });

  }


  hearts.sort(
    () => Math.random() - 0.5
  );


  hearts.forEach(
    data => {

      createRoundHeart(
        data.emoji,
        data.correct
      );

    }
  );


  heartMessage.textContent =
    "Find the ❤️ hearts!";


  clearTimeout(
    heartRoundTimer
  );


  heartRoundTimer =
    setTimeout(
      () => {

        if (heartRunning) {
          createHeartRound();
        }

      },
      3500
    );

}


/* =====================================================
   CREATE HEART
===================================================== */

function createRoundHeart(
  emoji,
  correct
) {

  if (!heartRunning) {
    return;
  }


  const heart =
    document.createElement("div");


  heart.className =
    "falling-heart";


  heart.textContent =
    emoji;


  heart.dataset.correct =
    correct;


  const maxX =
    Math.max(
      10,
      heartArea.clientWidth - 70
    );


  const maxY =
    Math.max(
      10,
      heartArea.clientHeight - 70
    );


  heart.style.left =
    10 +
    Math.random() * maxX +
    "px";


  heart.style.top =
    10 +
    Math.random() * maxY +
    "px";


  heart.addEventListener(
    "click",
    () => {

      if (!heartRunning) {
        return;
      }


      /* CORRECT */

      if (
        heart.dataset.correct ===
        "true"
      ) {

        heartPoints++;


        heartScore.textContent =
          heartPoints;


        heart.classList.add(
          "heart-pop"
        );


        heartMessage.textContent =
          "YES! ❤️ +1";


        setTimeout(
          () => {
            heart.remove();
          },
          220
        );

      }


      /* WRONG */

      else {

        heartMessage.textContent =
          "Wrong one! 😂";


        heart.classList.add(
          "wrong"
        );


        setTimeout(
          () => {

            heart.classList.remove(
              "wrong"
            );

          },
          300
        );

      }

    }
  );


  heartArea.appendChild(
    heart
  );

}


/* =====================================================
   FINISH HEART GAME
===================================================== */

function finishHeartGame() {

  if (!heartRunning) {
    return;
  }


  heartRunning = false;


  clearInterval(
    heartInterval
  );


  clearTimeout(
    heartRoundTimer
  );


  heartArea.innerHTML = "";


  heartTimer.textContent =
    "0";


  heartMessage.textContent =
    "Time's up! ❤️✨ You found " +
    heartPoints +
    " hearts!";


  setTimeout(
    () => {

      showStage(5);

    },
    1500
  );

}


/* =====================================================
   GIFT
===================================================== */

gift.addEventListener(
  "click",
  () => {

    if (
      gift.classList.contains(
        "open"
      )
    ) {
      return;
    }


    gift.classList.add(
      "open"
    );


    setTimeout(
      () => {

        giftMessage.classList.add(
          "show"
        );

      },
      450
    );


    setTimeout(
      () => {

        showStage(6);


        cakeInstruction.textContent =
          "Make a wish... then blow out the candle! 🕯️✨";

      },
      2200
    );

  }
);


/* =====================================================
   CAKE
===================================================== */

let cakeBlown = false;


blowBtn.addEventListener(
  "click",
  blowCandle
);


cake.addEventListener(
  "click",
  () => {

    if (!cakeBlown) {
      blowCandle();
    }

  }
);


function blowCandle() {

  if (cakeBlown) {
    return;
  }


  cakeBlown = true;


  flame.classList.add(
    "out"
  );


  blowBtn.disabled =
    true;


  blowBtn.textContent =
    "Wish made! ✨";


  cakeInstruction.textContent =
    "Wish granted! 🎂✨";


  setTimeout(
    launchFinale,
    1800
  );

}


/* =====================================================
   FINAL STAGE
===================================================== */

function launchFinale() {

  showStage(7);


  finalMessageBox.innerHTML =
    `
    <div class="message-card">

      <div class="message-title">
        A little message for you 🌸
      </div>

      <div class="message-text">
        ${birthdayMessage}
      </div>

      <button id="nextMessageBtn" class="main-btn">
        Next 💙
      </button>

    </div>
    `;


  createConfetti();

  startFireworks();


  setTimeout(
    createConfetti,
    2500
  );


  setTimeout(
    startFireworks,
    3500
  );


  const nextButton =
    document.getElementById(
      "nextMessageBtn"
    );


  nextButton.addEventListener(
    "click",
    () => {

      finalMessageBox.innerHTML =
        `
        <div class="message-card">

          <div class="message-title">
            One last thing... 💙
          </div>

          <div class="message-text">
            ${finalText}
          </div>

          <div class="final-cake">
            🎂
          </div>

        </div>
        `;


      createConfetti();

      startFireworks();

    }
  );

}


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti() {

  const colors = [
    "#ff6fc7",
    "#9d6cff",
    "#55a9ff",
    "#55dc9a",
    "#ffd45f",
    "#ffffff"
  ];


  for (
    let i = 0;
    i < 100;
    i++
  ) {

    const piece =
      document.createElement(
        "div"
      );


    piece.className =
      "confetti-piece";


    piece.style.left =
      Math.random() * 100 +
      "%";


    piece.style.animationDuration =
      2.5 +
      Math.random() * 3 +
      "s";


    piece.style.animationDelay =
      Math.random() * 1.5 +
      "s";


    piece.style.background =
      colors[
        Math.floor(
          Math.random() *
          colors.length
        )
      ];


    confetti.appendChild(
      piece
    );


    setTimeout(
      () => {

        piece.remove();

      },
      6500
    );

  }

}


/* =====================================================
   FIREWORKS
===================================================== */

function createFirework() {

  const firework =
    document.createElement(
      "div"
    );


  firework.className =
    "firework";


  firework.style.left =
    10 +
    Math.random() * 80 +
    "%";


  firework.style.top =
    10 +
    Math.random() * 60 +
    "%";


  fireworks.appendChild(
    firework
  );


  setTimeout(
    () => {

      firework.remove();

    },
    1400
  );

}


function startFireworks() {

  if (!fireworks) {
    return;
  }


  for (
    let i = 0;
    i < 8;
    i++
  ) {

    setTimeout(
      createFirework,
      i * 450
    );

  }

}


/* =====================================================
   REPLAY
===================================================== */

replayBtn.addEventListener(
  "click",
  () => {

    /* Stop games */

    balloonRunning = false;

    heartRunning = false;


    clearTimeout(
      balloonRoundTimer
    );


    clearTimeout(
      heartRoundTimer
    );


    clearInterval(
      heartInterval
    );


    /* Reset envelope */

    envelope.classList.remove("open");
openEnvelopeBtn.disabled = false;


/* Reset heart game */

heartArea.innerHTML = "";
heartScore.textContent = "0";
heartTimer.textContent = "20";
heartMessage.textContent = "Get ready! ❤️";

clearInterval(heartInterval);
clearTimeout(heartRoundTimer);

heartPoints = 0;
heartTime = 20;
heartRunning = false;


/* Reset gift */

gift.classList.remove("open");
giftMessage.classList.remove("show");


/* Reset cake */

flame.classList.remove("out");
blowBtn.disabled = false;
blowBtn.textContent = "Blow the Candle 🕯️";
cakeInstruction.textContent = "Make a wish...";
cakeBlown = false;


/* Reset final screen */

finalMessageBox.innerHTML = "";

confetti.innerHTML = "";
fireworks.innerHTML = "";


/* Restart terminal */

runTerminal();


/* Return to Stage 1 */

showStage(1);

});