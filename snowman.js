document.addEventListener("DOMContentLoaded", function () {
   const canvas = document.getElementById("canvas");
   drawGround(canvas);
   drawSnowText(canvas);
   drawSnowman(canvas);
   drawSnowflakes(canvas);
});

function drawGround(canvas) {
   const ctx = canvas.getContext("2d");

   // gray backgorund
   ctx.fillStyle = "#aaa";
   ctx.fillRect(0, 0, canvas.width, canvas.height);

   // brown ground
   ctx.fillStyle = "#8b3a3a";
   ctx.fillRect(0, canvas.height * 0.75, canvas.width, canvas.height * 0.25);
}

// snow text
function drawSnowText(canvas) {
   const ctx = canvas.getContext("2d");

   ctx.font = "80px Verdana";
   ctx.textAlign = "center";
   ctx.textBaseline = "top";
   ctx.fillStyle = "blue";
   ctx.fillText("SNOW", canvas.width / 2, 10);
}

// snowman
function drawSnowman(canvas) {
   const ctx = canvas.getContext("2d");

   ctx.fillStyle = "white";

   // bot
   ctx.beginPath();
   ctx.arc(150, 200, 50, 0, Math.PI * 2);
   ctx.fill();

   // mid
   ctx.beginPath();
   ctx.arc(150, 120, 40, 0, Math.PI * 2);
   ctx.fill();

   // top
   ctx.beginPath();
   ctx.arc(150, 60, 25, 0, Math.PI * 2);
   ctx.fill();
}

function drawSnowflakes(canvas) {
   const flakeSize = 8;
   for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      drawSingleFlake(canvas, x, y, flakeSize);
   }
}

// snowflakes
function drawSingleFlake(canvas, x, y, flakeSize) {
   const ctx = canvas.getContext("2d");

   ctx.beginPath();
   ctx.moveTo(x, y);
   ctx.lineTo(x + flakeSize / 2, y + flakeSize / 2);
   ctx.lineTo(x, y + flakeSize);
   ctx.lineTo(x - flakeSize / 2, y + flakeSize / 2);
   ctx.closePath();

   ctx.fillStyle = "#eee";
   ctx.fill();
}