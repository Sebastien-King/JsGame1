const canvas = document.getElementById("game");
const cineAspect = {x: 1920, y: 816};
const snAspect = {x: 1920, y: 1080};
const ctx = canvas.getContext("2d");
const keys = {};
const player = {x: 100, y: 100, size: 32, speed: 300, bx: 0, by: 0};
const collisionObj = {x: 700, y: 300, sx: 32, sy: 100};
const bounce = 400;

function resize() {
    canvas.width = snAspect.x / 2;
    canvas.height = snAspect.y / 2;
}

addEventListener("keydown", e => keys[e.code] = true);
addEventListener("keyup", e => keys[e.code] = false);
resize();

function isColliding(p, c) {
    return p.x < c.x + c.sx &&
        p.x + p.size > c.x &&
        p.y < c.y + c.sy &&
        p.y + p.size > c.y;
}

function update(dt) {
    const dx = !!(keys.KeyD || keys.ArrowRight) - !!(keys.KeyA || keys.ArrowLeft);
    const dy = !!(keys.KeyS || keys.ArrowDown) - !!(keys.KeyW || keys.ArrowUp);
    const length = Math.hypot(dx, dy) || 1;

    player.x += (dx / length * player.speed + player.bx) * dt;

    if (isColliding(player, collisionObj)) {
        const left = player.x + player.size / 2 < collisionObj.x + collisionObj.sx / 2;
        player.x = left ? collisionObj.x - player.size : collisionObj.x + collisionObj.sx;
        player.bx = left ? -bounce : bounce;
    }

    player.y += (dy / length * player.speed + player.by) * dt;

    if (isColliding(player, collisionObj)) {
        const above = player.y + player.size / 2 < collisionObj.y + collisionObj.sy / 2;
        player.y = above ? collisionObj.y - player.size : collisionObj.y + collisionObj.sy;
        player.by = above ? -bounce : bounce;
    }

    player.bx *= Math.pow(0.001, dt);
    player.by *= Math.pow(0.001, dt);
}

function draw() {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#7be9ff";
    ctx.fillRect(0, (canvas.height - cineAspect.y / 2) / 2, cineAspect.x / 2, cineAspect.y / 2);
    ctx.fillStyle = "#0e7800";
    ctx.fillRect(player.x, player.y, player.size, player.size);
    ctx.fillStyle = "#da0000";
    ctx.fillRect(collisionObj.x, collisionObj.y, collisionObj.sx, collisionObj.sy);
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