//
// This is only a SKELETON file for the 'Matrix' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Matrix {
  constructor(input) {
    this._input = input;
  }
  // Helper functions
  static parseRows(input) {
    return input.split('\n')
      .map(row => row.split(' ').map(Number));
  }
  static transpose(rows) {
    return rows[0]
      .map((_, i) => rows.map(row => row[i]));
  }
  // Lazy-loaded getters
  get rows() {
    if (!this._rows) 
      this._rows = Matrix.parseRows(this._input);
    return this._rows;
  }
  get columns() { 
    if (!this._columns) 
      this._columns = Matrix.transpose(this.rows);
    return this._columns; 
  }
}
