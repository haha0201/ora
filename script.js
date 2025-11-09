const canvas = document.getElementById("canvas")
//document.body.appendChild(canvas)
const ctx = canvas.getContext("2d")
var scale;
var mouseX = 1;
var mouseY = 1;
var winX = 0;
var winY = 0;
var leftBorder = 0;
var topBorder = 0;
var windowWidth = 0;
var windowHeight = 0;


var cs = 2;


var blocks = [];
var level = 1;
var bullets = [];


var playerX = 0;
var playerY = 0;
var cameraX = 0;
var cameraY = 0;
var playerSize = 35;

var timer = 0;
var timerStarted = false;

var velY = 0;
var velX = 0;
var onGround = false;
var grid = 50;

var arenaX = 1600;
var arenaY = 900;

const controller = new Controller()



function resize(){ 
  windowWidth = window.innerWidth;
  windowHeight = window.innerHeight;
  scale = window.innerWidth/canvas.width;
  if(window.innerHeight/canvas.height < window.innerWidth/canvas.width){
    scale = window.innerHeight/canvas.height;
  }
  leftBorder = windowWidth-canvas.width/2;
  topBorder = windowHeight-canvas.height/2;
  canvas.style.transform ="scale(" + scale +")";
  canvas.style.left = 1/2 * (windowWidth-canvas.width) + "px";
  canvas.style.top = 1/2 * (windowHeight-canvas.height) +"px";
  ctx.fillStyle = "rgb(255,0,0)"
}
window.onload = function(){
window.addEventListener("resize",resize)
canvas.addEventListener('mousemove', e => {
  mouseX = Math.round(e.pageX/scale - leftBorder/scale);
  mouseY = Math.round(e.pageY/scale - topBorder/scale);
});
canvas.addEventListener('mousedown', e => {
  clicked = true;

});
canvas.addEventListener('mouseup', e => {
  clicked = false;
});

resize();
}

function spawn(){
  blocks = [];
  bullets = [];
  let map = levels[level-1];
  arenaX = levels[level-1][0].length*grid;
  arenaY = levels[level-1].length*grid;
  for(let height in map){
    for(let width in map[height]){
      if (String(map[height][width]) == "1"){
        blocks.push(new Block(width*grid, height*grid, grid, grid))
      }
      if (String(map[height][width]) == "2"){
        playerX = width*grid+playerSize/2;
        playerY = height*grid+playerSize/2;
      }
      if (String(map[height][width]) == "3"){
        blocks.push(new Portal(width*grid, height*grid, grid, grid))
      }
      if (String(map[height][width]) == "4"){
        blocks.push(new Lava(width*grid, height*grid+1, grid, grid-1))
      }
      if (String(map[height][width]) == "5"){
        blocks.push(new FallingBlock(width*grid, height*grid+1, grid, grid-1))
      }
      if (String(map[height][width]) == "^"){
        blocks.push(new Spike(
          width*grid+grid/2, height*grid+3,
          width*grid, height*grid+grid,
          width*grid+grid, height*grid+grid));
      }
      if (String(map[height][width]) == "v"){
        blocks.push(new Spike(
          width*grid+grid/2, height*grid-3+grid,
          width*grid, height*grid,
          width*grid+grid, height*grid));
      }
      if (String(map[height][width]) == ">"){
        blocks.push(new Spike(
          width*grid, height*grid,
          width*grid, height*grid+grid,
          width*grid+grid, height*grid + grid/2));
      }
      if (String(map[height][width]) == "<"){
        blocks.push(new Spike(
          width*grid+grid, height*grid,
          width*grid+grid, height*grid+grid,
          width*grid, height*grid + grid/2));
      }
      if (String(map[height][width]) == "!<"){
        blocks.push(new Shooter(
          width*grid, height*grid, "left"));
      }
      if (String(map[height][width]) == "!>"){
        blocks.push(new Shooter(
          width*grid, height*grid, "right"));
      }
      if (String(map[height][width]) == "!v"){
        blocks.push(new Shooter(
          width*grid, height*grid, "down"));
      }
      if (String(map[height][width]) == "!^"){
        blocks.push(new Shooter(
          width*grid, height*grid, "up"));
      } 
    }
  }
}
spawn();

function menu(dt){

}
  
function update(dt){
  if (playerY > arenaY-playerSize/2){
    playerY = arenaY-playerSize/2;
    velY = 0;
    onGround = true;
  }
  if (timerStarted){
    timer += dt;
  }
  //LAST LEVEL
  if (level > levels.length){
    timerStarted = false;
  }
  if (playerY < playerSize/2){
    playerY = playerSize/2;
    velY = 0;
  }
  if (playerX < playerSize/2){
    playerX = playerSize/2;
    velX = 0;
  }
  if (playerX > arenaX-playerSize/2){
    playerX = arenaX-playerSize/2;
    velX = 0;
  }
  if (controller.up && onGround == true){
    velY = -0.92;
    onGround = false
  }
  if (controller.right){
    velX += 0.011*dt;
  }
  if (controller.left){
    velX -= 0.011*dt;
  }
  if (velX > 0.38){
    velX = 0.38;
  }
  if (velX < -0.38){
    velX = -0.38;
  }
  if (!controller.right && !controller.left){
    velX *= Math.pow(0.975, dt)
  }
  velY += dt/400;

  cameraX -= (cameraX-playerX)/(60/dt);
  cameraY -= (cameraY-playerY)/(60/dt);
  for(var i of blocks){
    i.update(dt);
  }
  for(var i of bullets){
    i.update(dt);
  }
  bullets = bullets.filter((e) => e.delete !== 1)

  onGround = false;

  playerX += velX * dt;
  for(var i of blocks){
    if (playerX+playerSize/2 > i.x && playerX-playerSize/2 < i.x + i.w && playerY+playerSize/2 > i.y && playerY-playerSize/2 < i.y + i.h){

      if (i.type === "block"){
      if (playerX < i.x+i.w/2){
        playerX = i.x-playerSize/2;
        velX = 0;
      }
      if (playerX > i.x+i.w/2){
        playerX = i.x+i.w+playerSize/2;
        velX = 0;
      }
      }

      if (i.type === "portal"){
        level++;
        spawn();
      }
      if (i.type === "lava"){
        spawn();
      }
      
    }
  }
  playerY += velY * dt;
  for(var i of blocks){
    if (playerX+playerSize/2 > i.x && playerX-playerSize/2 < i.x + i.w && playerY+playerSize/2 > i.y && playerY-playerSize/2 < i.y + i.h){

      if (i.type === "block"){
      if (playerY < i.y+i.h/2){
        playerY = i.y-playerSize/2;
        onGround = true;
        velY = 0;
        if (i.falling === false){
          i.falling = true;
        }
      }
      if (playerY > i.y+i.h/2){
        playerY = i.y+i.h+playerSize/2;
        velY = 0;
      }
      }

      if (i.type === "portal"){
        level++;
        spawn();
      }
      if (i.type === "lava"){
        spawn();
      }
      
    }
  }

}

function display(){  
  ctx.textAlign = "center";
  ctx.globalCompositeOperation = "source-over";
  winX = canvas.width;
  winY = canvas.height;




  ctx.clearRect(0, 0, winX, winY)
  ctx.fillStyle = "rgb(0, 0, 0)";
  ctx.fillRect(0, 0, winX, winY);
  ctx.fillStyle = "rgb(200, 200, 200)"
  ctx.fillRect(-cameraX+800, -cameraY+450, arenaX, arenaY)

  ctx.fillStyle = "rgb(100, 0, 0)"
  ctx.fillRect(playerX-playerSize/2-cameraX+800, playerY-playerSize/2-cameraY+450, playerSize, playerSize)

  textFont(30);
  ctx.fillStyle = "rgb(100, 100, 100)"
  ctx.textAlign = "right";
  ctx.fillText(level, 1570, 870)
  ctx.textAlign = "center";

  textFont(30);
  ctx.textAlign = "left";
  ctx.fillText(Math.floor(timer/100)/10+'s', 30, 870);
  ctx.textAlign = "center";

  for(var i of blocks){
    i.draw();
  }
  for(var i of bullets){
    i.draw();
  }


}
function getBorders(){
    let stuff = windowHeight/windowWidth;

  let realWindowWidth = windowWidth;
  let realWindowHeight = windowHeight;
  if (stuff > 9/16){
    realWindowHeight = windowWidth * 9/16;
  }
  if (stuff < 9/16){
    realWindowWidth = windowHeight * 16/9;
  }

  let changeX = Math.abs(realWindowWidth - windowWidth);
  let changeY = Math.abs(realWindowHeight - windowHeight);

  leftBorder = changeX/2;
  topBorder = changeY/2;
}


function mainLoop(timestamp){
      // Throttle the frame rate.    
    if (timestamp < lastFrameTimeMs + (1000 / maxFPS)) {
        requestAnimationFrame(mainLoop);
        return;
    }
    delta += timestamp - lastFrameTimeMs;
    lastFrameTimeMs = timestamp;

    if (timestamp > lastFpsUpdate + 1000) {
        fps = 0.4 * framesThisSecond + 0.6 * fps;

        lastFpsUpdate = timestamp;
        framesThisSecond = 0;
    }
    framesThisSecond++;

    var numUpdateSteps = 0;
    while (delta >= timestep) {
        if (cs == 2){
        update(timestep);
        }

        delta -= timestep;
        if (++numUpdateSteps >= 240) {
            panic();
            break;
        }
    }


  getBorders();
  if (cs == 2){
  display();
  }
  if (cs == 1){
  menu();
  }
  requestAnimationFrame(mainLoop);
}
document.onkeydown = function(e){
  controller.keys[e.keyCode] =  true;
  if (controller.right){
    timerStarted = true;
  }
}
document.onkeyup = function(e){
  controller.keys[e.keyCode] = false;
}

requestAnimationFrame(mainLoop);