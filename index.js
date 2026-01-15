var secondHTML = document.getElementById("second");
var tensHTML = document.getElementById("tens");
var minuteHTML = document.getElementById("minute")
var hourHtTML = document.getElementById("hour")


var startBtn = document.getElementById("btn-start");
var finishBtn = document.getElementById("btn-stop");
var resetBtn = document.getElementById("btn-reset");
// variable that store time
let interval
let second = 0
let tens = 0
let minute = 0
let hour = 0

startBtn.addEventListener("click", function () {
    interval = setInterval(startTimer, 10) // setInterval(functionName, timeInMilliseconds)

});
function startTimer() {
    tens++;
    if (tens < 10) {
        tensHTML.textContent = "0" + tens
    }

    if (tens < 100 && tens > 10) {
        tensHTML.textContent = tens
    }
    if (tens >= 100) {
        second++
        tens = 0
        tensHTML.textContent = tens

    }
    if (second < 10) {
        secondHTML.textContent = "0" + second
    }
    if (second < 60 && second >= 10) {
        secondHTML.textContent = second
    }
    // 
    if (second >= 60) {
        minute++
        second = 0
        secondHTML.textContent = "00"
    }
    if (minute < 10) {
        minuteHTML.textContent = "0" + minute
    }
    if (minute < 60 && minute >= 10) {
        minuteHTML.textContent = minute

    }
    // homwerok the hours
    if (minute >= 60) {
        hour++
        minute = 0
        minuteHTML.textContent = "00"

    }
    if (hour < 10) {
        hourHtTML.textContent = "0" + hour
    }


}
finishBtn.addEventListener("click", function () {
    clearInterval(interval)
}

)
resetBtn.addEventListener("click", function () {
    clearInterval(interval)
    tens = 0
    second = 0
    minute = 0
    hour = 0
    tensHTML.textContent = "00";
    secondHTML.textContent = "00";
    minuteHTML.textContent = "00";
    hourHtTML.textContent = "00"
}

)
