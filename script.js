/* ===== CONFIG ===== */
var radius = 350;
var autoRotate = true;
var rotateSpeed = -60;
var imgWidth = 150;
var imgHeight = 200;

/* ===== DOM READY ===== */
window.addEventListener("load", function () {

  var odrag = document.getElementById("drag-container");
  var ospin = document.getElementById("spin-container");
  var ground = document.getElementById("ground");

  var aImg = ospin.getElementsByTagName("img");
  var aEle = [...aImg];

  /* ===== SIZE SETUP ===== */
  ospin.style.width = imgWidth + "px";
  ospin.style.height = imgHeight + "px";

  ground.style.width = radius * 3 + "px";
  ground.style.height = radius * 3 + "px";

  /* ===== INIT POSITION ===== */
  function init(delayTime = 1) {
    for (let i = 0; i < aEle.length; i++) {
      aEle[i].style.transform =
        `rotateY(${i * (360 / aEle.length)}deg) translateZ(${radius}px)`;
      aEle[i].style.transition = "transform 1s";
      aEle[i].style.transitionDelay =
        delayTime || (aEle.length - i) / 4 + "s";
    }
  }

  setTimeout(() => init(1), 1000);

  /* ===== ROTATION VARIABLES ===== */
  var sX, sY, nX, nY;
  var desX = 0, desY = 0;
  var tX = 0, tY = 10;

  function applyTransform(obj) {
    if (tY > 180) tY = 180;
    if (tY < 0) tY = 0;
    obj.style.transform =
      `rotateX(${-tY}deg) rotateY(${tX}deg)`;
  }

  function playSpin(yes) {
    ospin.style.animationPlayState = yes ? "running" : "paused";
  }

  /* ===== AUTO ROTATE ===== */
  if (autoRotate) {
    var animationName = rotateSpeed > 0 ? "spin" : "spinRevert";
    ospin.style.animation =
      `${animationName} ${Math.abs(rotateSpeed)}s infinite linear`;
  }

  /* ===== DRAG ROTATION (INERTIA INCLUDED) ===== */
  document.onpointerdown = function (e) {
    clearInterval(odrag.timer);

    sX = e.clientX;
    sY = e.clientY;

    this.onpointermove = function (e) {
      nX = e.clientX;
      nY = e.clientY;

      desX = nX - sX;
      desY = nY - sY;

      tX += desX * 0.1;
      tY += desY * 0.1;

      applyTransform(odrag);

      sX = nX;
      sY = nY;
    };

    this.onpointerup = function () {
      odrag.timer = setInterval(function () {
        desX *= 0.95;
        desY *= 0.95;

        tX += desX * 0.1;
        tY += desY * 0.1;

        applyTransform(odrag);
        playSpin(false);

        if (Math.abs(desX) < 0.5 && Math.abs(desY) < 0.5) {
          clearInterval(odrag.timer);
          playSpin(true);
        }
      }, 17);

      document.onpointermove = document.onpointerup = null;
    };

    return false;
  };

  /* ===== MOUSE WHEEL ZOOM ===== */
  document.onmousewheel = function (e) {
    e = e || window.event;
    var d = e.wheelDelta / 20 || -e.detail;
    radius += d;

    if (radius < 120) radius = 120;
    if (radius > 500) radius = 500;

    init(1);
  };

});

window.addEventListener("load", function () {

  /* ===== MUSIC ===== */
  const music = document.getElementById("bg-music");

  if (music) {
    const tryPlay = (e) => {
      music.play().then(() => {
        console.log('bg-music playing');
      }).catch(err => {
        console.error('Audio play failed:', err);
      });
    };
    document.addEventListener('pointerdown', tryPlay, { once: true });
  }

});
