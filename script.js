function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    "現在時刻：" + now.toLocaleTimeString("ja-JP");
}

updateClock();

setInterval(updateClock, 1000);

