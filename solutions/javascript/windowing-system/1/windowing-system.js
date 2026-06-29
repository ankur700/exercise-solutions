// @ts-check

/**
 * Implement the classes etc. that are needed to solve the
 * exercise in this file. Do not forget to export the entities
 * you defined so they are available for the tests.
 */

export function Size(width = 80, height = 60){
  this.width = width;
  this.height = height;
}
Size.prototype.resize = function (w, h) {
  this.width = w;
  this.height = h;
}

export function Position(x = 0, y = 0) {
    this.x = x;
    this.y = y;
}
Position.prototype.move = function (x,y){
  this.x =x;
  this.y =y;
}

export class ProgramWindow{
  constructor(screenSize , size, position ){
    this.screenSize = new Size(800, 600);
    this.size  = new Size();
    this.position = new Position();
  }

  resize(newSize) {
    if(newSize.width > this.screenSize.width || newSize.height > this.screenSize.height){
      this.size = new Size(
        this.screenSize.width - this.position.x,
        this.screenSize.height - this.position.y,
      )
    }else {
      this.size = new Size(
        newSize.width < 1 ? 1 : newSize.width,
        newSize.height < 1 ? 1 : newSize.height,
      )
    }
  }

  move(newPosition) {
    if(newPosition.x + this.size.width >  this.screenSize.width || newPosition.y + this.size.height >  this.screenSize.height ){
          this.position = new Position(
            newPosition.x - (newPosition.x +  this.size.width - this.screenSize.width),
            newPosition.y - (newPosition.y +  this.size.height - this.screenSize.height)
          )
        }else if(newPosition.x <= 0 || newPosition.y <= 0){
          this.position = new Position(0 ,0 )
        }else {
           this.position = new Position(newPosition.x, newPosition.y)
        }
      }
  }

export function changeWindow(newProgramWindow) {
  newProgramWindow.size = new Size(400, 300);
  newProgramWindow.position = new Position(100, 150);
  const programWindow  = new ProgramWindow({
    constructor(size, position){
      this.size = new Size(newProgramWindow.size.width, newProgramWindow.size.height);
      this.position = new Position(newProgramWindow.position.x, newProgramWindow.position.y);
    }
  });
  return newProgramWindow;
}