// HTMLの要素を取得
const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");

// タイマーの変数
let totalSeconds = 0;
let timerInterval = null;

// 時間を画面に表示する関数
function updateDisplay() {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    timerDisplay.textContent =
        `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

// スタートボタン
startBtn.addEventListener("click", function () {

    // すでに動いている場合は何もしない
    if (timerInterval !== null) {
        return;
    }

    // 入力された時間を取得
    const hours = Number(hoursInput.value);
    const minutes = Number(minutesInput.value);
    const seconds = Number(secondsInput.value);

    // 入力内容を確認
    if (
        !Number.isInteger(hours) ||
        !Number.isInteger(minutes) ||
        !Number.isInteger(seconds) ||
        hours < 0 ||
        minutes < 0 || minutes > 59 ||
        seconds < 0 || seconds > 59
    ) {
        message.textContent = "正しい時間を入力してください。";
        return;
    }

    // 初回または終了後は入力欄から時間を設定
    if (totalSeconds === 0) {
        totalSeconds = hours * 3600 + minutes * 60 + seconds;
    }

    // 0秒の場合
    if (totalSeconds === 0) {
        message.textContent = "時間を設定してください。";
        updateDisplay();
        return;
    }

    message.textContent = "";
    updateDisplay();

    // 1秒ごとにカウントダウン
    timerInterval = setInterval(function () {
        totalSeconds--;

        updateDisplay();

        // 0秒になったら終了
        if (totalSeconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            totalSeconds = 0;

            message.textContent = "時間になりました！";
        }
    }, 1000);
});

// ストップボタン
stopBtn.addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;
});

// リセットボタン
resetBtn.addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;

    totalSeconds = 0;

    hoursInput.value = 0;
    minutesInput.value = 0;
    secondsInput.value = 0;

    message.textContent = "";

    updateDisplay();
});

// 最初の表示
updateDisplay();
