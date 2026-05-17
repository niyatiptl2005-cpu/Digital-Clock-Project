
function Clock() {

    let now = new Date();

    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    document.getElementById('date').innerHTML = date;
    document.getElementById('time').innerHTML = time;

}

setInterval(Clock, 1000);
Clock();