
export class Triangle {
  private _a: number;
  private _b: number;
  private _c:number;

  constructor(a:number, b:number, c: number) {
    this._a = a;
    this._b = b;
    this._c = c;
  }


  private isTriangle(){
    let side1 = this._a;
    let side2 = this._b;
    let side3 = this._c;
    let notZero = (side1 && side2 && side3) > 0;
    let triangleEquality = (side1 + side2 >= side3) && (side2 + side3 >= side1) && (side1 + side3 >= side2)
    return notZero && triangleEquality
  }

  get isEquilateral() {
    if(this.isTriangle()){
      return this._a === this._b && this._a === this._c;
    }
    return false;
  }

  get isIsosceles() {
    if(this.isTriangle()){
      return (this._a === this._b || this._a === this._c) 
      || (this._b === this._c || this._a === this._c);
    }
    return false;
  }

  get isScalene() {
    if(this.isTriangle()){
      return this._a !== this._b && this._a !== this._c && this._b !== this._c;
    }
    return false;
  }
}


