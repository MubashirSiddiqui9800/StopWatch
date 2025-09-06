let [seconds,minutes,hours] = [0,0,0];
let display = document.getElementById("display");
let timer = null;
let stopWatch = () =>{
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;
        };
    };
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    display.innerHTML = h +":"+ m +":"+ s;
};

let watchStart = ()=>{
    if (timer !== null) {
        clearInterval(timer);
    }
    timer = setInterval(stopWatch,1000);
};

let watchStop = ()=>{
    clearInterval(timer);
};
let watchReset = ()=>{
    clearInterval(timer);
    [seconds,minutes,hours] = [0,0,0];
    display.innerHTML = "00 : 00 : 00"
};