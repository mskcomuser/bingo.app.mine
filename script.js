
// ドラムロール音源
const drumroll = new Audio("sounds/drumroll.mp3");

// 抽選中の状態
let isDrawing = false;

// 抽選
function drawNumber() {
  if (numbers.length === 0 || isDrawing) {
    return;
  }

  isDrawing = true;
  drawButton.disabled = true;

  // 抽選演出
  currentNumber.textContent = "??";
  numberMessage.textContent = "GOOD LUCK...";

  // ドラムロール再生
  drumroll.currentTime = 0;
  drumroll.volume = 0.8;

  const playPromise = drumroll.play();

  if (playPromise !== undefined) {
    playPromise.catch((error) => {
      console.log("音声を再生できませんでした:", error);
    });
  }

  // 5秒後に数字を確定
  setTimeout(() => {
    drumroll.pause();
    drumroll.currentTime = 0;

    // 未抽選の数字を取得
    const number = numbers.pop();

    // 履歴に追加
    drawnNumbers.unshift(number);

    // 数字を表示
    currentNumber.textContent = number;
    numberMessage.textContent = "GOOD LUCK!";

    updateDisplay();

    isDrawing = false;

    // 75回終了
    if (numbers.length === 0) {
      numberMessage.textContent = "ALL NUMBERS DRAWN!";
      drawButton.disabled = true;
      drawButton.textContent = "FINISHED!";
    } else {
      drawButton.disabled = false;
    }

  }, 5000);
}
