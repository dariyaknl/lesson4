const display = document.querySelector("#display");
const logContainer = document.querySelector("#consoleLogs");

function customLog(message) {
    console.log(message);
    logContainer.innerHTML += `> ${message}<br>`;
    logContainer.scrollTop = logContainer.scrollHeight; 
}

function runEventLoopDemo() {
    logContainer.innerHTML =  "> Консоль браузера:<br>";
    customLog("Начало синхронного кода");

    setTimeout(() => {
        customLog("Макрозадача: setTimeout (0мс)");
    }, 0);

    Promise.resolve().then(() => {
        customLog("Микрозадача: Promise.then");
    });

    customLog("Конец синхронного кода");
    display.textContent = "Смотри порядок в консоли!";
}  

function runDeadlock() {
    display.textContent = "Браузер завис на 3 секунды...";
    customLog("Начало тяжелого цикла");
    const start = Date.now();
    while (Date.now() - start < 3000) {
    }

    customLog("Цикл завершен. Теперь интерфейс ожил.");
    display.textContent = "Ожил!";
}

function checkLuck() {
    return new Promise((resolve, reject) => {
        display.textContent = "Гадаем...";
        setTimeout(() => {
            const isHappy = Math.random() > 0.5;
            isHappy ? resolve("Успех!") : reject("Ошибка!");
        }, 1500);
    });
}

function runPromiseRace() {
    checkLuck()
    .then(result => {
        display.textContent = result;
        customLog(result);
    })
    .catch(error => {
        display.textContent = error;
        customLog(error);
    })
    .finally(() => {
        customLog("Проверка завершена.");
    });
}



const timerInput = document.getElementById("timerInput");
const timerDisplay = document.getElementById("timerDisplay");
const startTimerBtn = document.getElementById("startTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");

let timerInterval = null;

function wait(seconds) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, seconds * 1000);
    });
}

function startTimer() {
    let seconds = Number(timerInput.value);

    if (seconds <= 0 || isNaN(seconds)) {
        alert("Введите число больше 0");
        return;
    }

    clearInterval(timerInterval);

    timerDisplay.textContent = seconds;

    timerInterval = setInterval(() => {
        seconds--;
        timerDisplay.textContent = seconds;

        if (seconds <= 0) {
            clearInterval(timerInterval);
        }
    }, 1000);

    wait(seconds).then(() => {
        timerDisplay.textContent = "Время вышло!";
        document.body.style.backgroundColor = "#1e1e1e";
    });
}

function resetTimer() {
    clearInterval(timerInterval);
    timerDisplay.textContent = "0";
    timerInput.value = "";
    document.body.style.backgroundColor = "";
}

startTimerBtn.addEventListener("click", startTimer);
resetTimerBtn.addEventListener("click", resetTimer);
