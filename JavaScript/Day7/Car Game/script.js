var car = document.getElementById("car");
var road = document.getElementById("road");

var step = 10;
var x = car.offsetLeft;
var y = car.offsetTop;

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") x -= step;
  else if (e.key === "ArrowRight") x += step;
  else if (e.key === "ArrowUp") y -= step;
  else if (e.key === "ArrowDown") y += step;
  else return;
  e.preventDefault();
  x = clamp(x, 0, road.clientWidth - car.offsetWidth);
  y = clamp(y, 0, road.clientHeight - car.offsetHeight);

  car.style.left = x + "px";
  car.style.top = y + "px";
});


let roadY=0;
function moveRoad() {
  roadY += 4;
  road.style.backgroundPositionY = roadY + "px";
  requestAnimationFrame(moveRoad);
}
moveRoad();