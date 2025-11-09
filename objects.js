class Block{
  constructor(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = "block"
  }
  update(dt){

  }
  draw(){
    ctx.fillStyle = "rgb(0, 0, 0)"
    ctx.fillRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgb(0, 0, 0)"
    ctx.strokeRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    
  }
}
class FallingBlock{
  constructor(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = "block"
    this.falling = false;
    this.velY = 0;
  }
  update(dt){
    if (this.falling){
      this.velY += dt/1900;
    }
    this.y += this.velY*dt;
  }
  draw(){
    ctx.fillStyle = "rgb(69, 17, 99)"
    ctx.fillRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgb(69, 17, 99)"
    ctx.strokeRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    
  }
}

class Portal{
  constructor(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = "portal"
  }
  update(dt){

  }
  draw(){
    ctx.fillStyle = "rgb(0, 0, 100)"
    ctx.fillRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgb(0, 0, 100)"
    ctx.strokeRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    
  }
}

class Lava{
  constructor(x, y, w, h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = "lava"
  }
  update(dt){

  }
  draw(){
    ctx.fillStyle = "rgb(255, 0, 0)"
    ctx.fillRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgb(255, 0, 0)"
    ctx.strokeRect(this.x-cameraX+800, this.y-cameraY+450, this.w, this.h)
    
  }
}
class Bullet{
  constructor(x, y, rot, s, speed){
    this.x = x;
    this.y = y;
    this.rot = rot;
    this.s = s*6/7;
    this.speed = speed;
    this.vX = Math.cos(this.rot)*this.speed;
    this.vY = Math.sin(this.rot)*this.speed;
    this.type = "lava";
    this.typeBruh = "bullet";
  }
  update(dt){
    this.x += this.vX*dt;
    this.y += this.vY*dt;
    for(var i of blocks){
      if (i.type == "block"){
        if (this.x + this.s > i.x && this.x - this.s < i.x + i.w && this.y + this.s > i.y && this.y - this.s < i.y + i.h){
          this.delete = 1;
        }
      }
    }
    if (this.x + this.s > playerX - playerSize/2 && this.x - this.s < playerX + playerSize/2 && this.y + this.s > playerY - playerSize/2 && this.y - this.s < playerY + playerSize/2){
      this.delete = 1;
      spawn();
      //noob you died XD
    }
    if (this.x < this.s){
      this.delete = 1;
    }
    if (this.x > arenaX - this.s){
      this.delete = 1;
    }
    if (this.y < this.s){
      this.delete = 1;
    }
    if (this.y > arenaY - this.s){
      this.delete = 1;
    }
  }
  draw(){
    ctx.fillStyle = "rgb(200, 0, 0)"
    ctx.fillRect(this.x-cameraX+800-this.s, this.y-cameraY+450-this.s, this.s*2, this.s*2)
  }
}
class Shooter{
  constructor(x, y, direction){
    this.x = x;
    this.y = y;
    this.w = 50;
    this.h = 50;
    
    this.reload = 150;
    this.maxReload = 1500;
    this.dir = direction;
    if (this.dir === "down"){
      this.x += 50;
    }
    if (this.dir === "up"){
      this.y += 50;
    }
    if (this.dir === "left"){
      this.x += 50;
      this.y += 50;
    }
    
    this.type = "sniper";
  }
  update(dt){
    //Literally something
    this.reload -= dt;
    if (this.reload < 0){
      this.reload = this.maxReload;
      let rot = 0;
      if (this.dir === "up"){
        bullets.push(new Bullet(this.x+this.w/2, this.y-10, -Math.PI/2, 9, 0.8))
      }
      if (this.dir === "down"){
        bullets.push(new Bullet(this.x-this.w/2, this.y+10, Math.PI/2, 9, 0.8))
      }
      if (this.dir === "right"){
        bullets.push(new Bullet(this.x+10, this.y+this.w/2, 0, 9, 0.8))
      }
      if (this.dir === "left"){
        bullets.push(new Bullet(this.x-10, this.y-this.w/2, Math.PI, 9, 0.8))
      }
      
    }
  }
  draw(){
    ctx.fillStyle = "rgb(150, 0, 0, 0.5)"
    ctx.save();
    ctx.translate(this.x-cameraX+800, this.y-cameraY+450)
    if (this.dir === "left")ctx.rotate(-Math.PI/2)
    if (this.dir === "right")ctx.rotate(Math.PI/2)
    if (this.dir === "up")ctx.rotate(0)
    if (this.dir === "down")ctx.rotate(Math.PI)

    if (this.dir === "right"){
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(20, -15)
    ctx.lineTo(30, -15)
    ctx.lineTo(50, 0)
    ctx.fill();
    }
    if (this.dir === "up"){
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(20, -15)
    ctx.lineTo(30, -15)
    ctx.lineTo(50, 0)
    ctx.fill();
    }
    if (this.dir === "down"){
    ctx.beginPath()
    ctx.moveTo(50, 0)
    ctx.lineTo(30, -15)
    ctx.lineTo(20, -15)
    ctx.lineTo(0, 0)
    ctx.fill();
    }
    if (this.dir === "left"){
    ctx.beginPath()
    ctx.moveTo(50, 0)
    ctx.lineTo(30, -15)
    ctx.lineTo(20, -15)
    ctx.lineTo(0, 0)
    ctx.fill();
    }

    ctx.restore();

  }
}
class Spike{
  constructor(x1, y1, x2, y2, x3, y3){
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
    this.x3 = x3;
    this.y3 = y3;
    this.type = "spike";
  }
  update(dt){
      for(var sideP = 4; sideP--; sideP>0){
        for(var sideT = 3; sideT--; sideT>0){
          let a = 0;
          let b = 0;
          let c = 0;
          let d = 0;
          let p = 0;
          let q = 0;
          let r = 0;
          let s = 0;
          if (sideP === 0){
            //Top
            a = playerX-playerSize/2;
            b = playerY-playerSize/2;
            c = playerX+playerSize/2;
            d = playerY-playerSize/2;
          }
          if (sideP === 1){
            //Bottom
            a = playerX-playerSize/2;
            b = playerY+playerSize/2;
            c = playerX+playerSize/2;
            d = playerY+playerSize/2;
          }
          if (sideP === 2){
            //Left
            a = playerX-playerSize/2;
            b = playerY-playerSize/2;
            c = playerX-playerSize/2;
            d = playerY+playerSize/2;
          }
          if (sideP === 3){
            //Right
            a = playerX+playerSize/2;
            b = playerY-playerSize/2;
            c = playerX+playerSize/2;
            d = playerY+playerSize/2;
          }
          if (sideT === 0){
            p = this.x1;
            q = this.y1;
            r = this.x2;
            s = this.y2;
          }
          if (sideT === 1){
            p = this.x2;
            q = this.y2;
            r = this.x3;
            s = this.y3;
          }
          if (sideT === 2){
            p = this.x3;
            q = this.y3;
            r = this.x1;
            s = this.y1;
          }
          if(intersect(a,b,c,d,p,q,r,s)){
            spawn();
          }
        }
      }      
  }
  draw(){
    ctx.fillStyle = "rgb(60, 60, 60)"
    ctx.beginPath();
    ctx.moveTo(this.x1-cameraX+800, this.y1-cameraY+450);
    ctx.lineTo(this.x2-cameraX+800, this.y2-cameraY+450);
    ctx.lineTo(this.x3-cameraX+800, this.y3-cameraY+450);
    ctx.lineTo(this.x1-cameraX+800, this.y1-cameraY+450);
    ctx.fill();
  }
}