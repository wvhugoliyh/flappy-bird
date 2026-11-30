const TICK_RATE = 1 / 60
let oldTime;
let remain = 0;

function update() {}

function frame(newTime) {
    if (oldTime === null) {
        oldTime = newTime;
    }

    dt = (newTime - oldTime) / 1000; 
    for (i = 0; i < Math.floor(dt / TICK_RATE + remain); i++) {
        update();
    }

    remain = dt % TICK_RATE;
    oldTime = newTime;
    requestAnimationFrame(frame);
}

frame();