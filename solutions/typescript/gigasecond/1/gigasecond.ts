
export class Gigasecond {
      private gigaSecond: number = 1000000000;
    private miliSecondsInASecond: number = 1000;
    private originalDate: Date;

    constructor(public time: Date) {
      this.originalDate = time;
    }

  public date(){
    const newDate: Date = new Date(this.originalDate.getTime() + (this.miliSecondsInASecond * this.gigaSecond));
    return newDate;
  }
}
