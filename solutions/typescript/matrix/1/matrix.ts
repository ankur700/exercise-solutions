export class Matrix {
  private grid: number[][];

  constructor(matrix: string) {
    this.grid = matrix
      .trim()
      .split("\n")
      .map(row => row.trim().split(/\s+/).map(Number));
  }

  get rows(): number[][] {
    return this.grid;
  }

  get columns(): number[][] {
    return this.grid[0].map((_, colIndex) =>
      this.grid.map(row => row[colIndex])
    );
  }
}
