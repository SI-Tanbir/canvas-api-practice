canvas = document.getElementById('canvas1');
ctx = canvas.getContext('2d');

// Set canvas dimensions
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

console.log(ctx);


ctx.beginPath();
ctx.arc(200, 200, 50, 0, Math.PI * 2);
ctx.fillStyle = 'red';
ctx.fill();
ctx.strokeStyle = 'green';
ctx.lineWidth = 10;
ctx.setLineDash([20, 5]);
ctx.stroke();