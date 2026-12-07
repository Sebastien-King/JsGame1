const canvas = document.getElementById("game");
const cineAspect = {x: 1920, y: 816 };
const snAspect = {x: 1920, y: 1080};
const ctx = canvas.getContext("2d");
const keys = {};
const player = {x: 100, y: 100, size: 32, speed: 300};

function resize() {
    canvas.width = snAspect.x / 2;
    canvas.height = snAspect.y / 2;
}

//addEventListener("resize", resize);
addEventListener("keydown", e => keys[e.code] = true);
addEventListener("keyup", e => keys[e.code] = false);
resize();

function update(dt) {
    const dx = !!(keys.KeyD || keys.ArrowRight) - !!(keys.KeyA || keys.ArrowLeft);
    const dy = !!(keys.KeyS || keys.ArrowDown) - !!(keys.KeyW || keys.ArrowUp);
    const length = Math.hypot(dx, dy) || 1;

    player.x += dx / length * player.speed * dt;
    player.y += dy / length * player.speed * dt;
}

function draw() {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#7be9ff"
    ctx.fillRect(0, (canvas.height - cineAspect.y / 2) / 2, cineAspect.x / 2, cineAspect.y / 2);
    ctx.fillStyle = "#0e7800";
    ctx.fillRect(player.x, player.y, player.size, player.size);
}

let last = performance.now();

function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}

requestAnimationFrame(loop);