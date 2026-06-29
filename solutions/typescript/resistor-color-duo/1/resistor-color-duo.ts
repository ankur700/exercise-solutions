let Colors: string[] = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];

let result: number = 0;
export function decodedValue(args:string[] ): number {
  let array: number[] = [];
    args.forEach((arg) => {
      Colors.filter(color => {
          if(color === arg){
            array.push(Colors.indexOf(color))
          }
        })
    })
    if(array.length !== 0){
      result = Number(`${array[0]}${array[1]}`)
    }
    return result;
}