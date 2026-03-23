function Time(){

let date = new Date();

let time = date.toLocaleTimeString();

document.getElementById("clock").innerHTML = time;

}

setInterval(Time,200);