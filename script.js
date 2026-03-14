let display = document.getElementById("display")
let startBtn = document.getElementById("start")
let pauseBtn = document.getElementById("pause")
let resetBtn = document.getElementById("reset")
let lapBtn = document.getElementById("lap")
let laps = document.getElementById("laps")

let startTime = 0
let elapsedTime = 0
let timer = null

function formatTime(ms){

let milliseconds = Math.floor((ms % 1000) / 10)
let seconds = Math.floor((ms / 1000) % 60)
let minutes = Math.floor((ms / (1000 * 60)) % 60)
let hours = Math.floor(ms / (1000 * 60 * 60))

return (
(hours < 10 ? "0" + hours : hours) + ":" +
(minutes < 10 ? "0" + minutes : minutes) + ":" +
(seconds < 10 ? "0" + seconds : seconds) + ":" +
(milliseconds < 10 ? "0" + milliseconds : milliseconds)
)
}

function updateTime(){

elapsedTime = Date.now() - startTime
display.innerText = formatTime(elapsedTime)

}

startBtn.onclick = function(){

if(timer) return

startTime = Date.now() - elapsedTime
timer = setInterval(updateTime,10)

}

pauseBtn.onclick = function(){

clearInterval(timer)
timer = null

}

resetBtn.onclick = function(){

clearInterval(timer)

timer = null
elapsedTime = 0
display.innerText = "00:00:00:00"
laps.innerHTML = ""

}

lapBtn.onclick = function(){

let li = document.createElement("li")
li.innerText = display.innerText
laps.appendChild(li)

}