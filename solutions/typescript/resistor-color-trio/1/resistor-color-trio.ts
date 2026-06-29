let Colors: string[] = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
let result: string = '';

 export function decodedResistorValue(args:string[] ): string {
  let array: number[] = [];
  let zeros: string = ``;
  args.forEach((arg) => {
    Colors.filter(color => {
      if(color === arg){
        array.push(Colors.indexOf(color))
      }
    })
  })
   
  // get zeros value
  for(let i = 1; i <= array[2]; i++){
    zeros = zeros + `0`;
  }

 if(zeros === ''){
    if(array[0] === 0){
      result = `${array[1]}`
    }else if(array[0] === 0 && array[1] === 0){      
      result = `0`
    }else {
      result = `${array[0]}${array[1]}`
    }
  }else {
    if(array[0] === 0){
      result = `${array[1]}`
    }else if(array[0] === 0 && array[1] === 0){      
      result = `0` + zeros
    }else {
      result = `${array[0]}${array[1]}`+ zeros
    }
  }
   
  if(result.includes('000000000') && Number(result) % 1000000000 === 0){
    result = (Number(result)/1000000000).toString() + ' gigaohms'
  }else if(result.includes('000000') && Number(result) % 1000000 === 0){
    result = (Number(result)/1000000).toString() + ' megaohms'
  }else if(result.includes('000') && Number(result) % 1000 === 0){
    result = (Number(result)/1000).toString() + ' kiloohms'
  }else {
    result = result + ' ohms'
  }

  return result;
}