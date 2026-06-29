/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */

export function cookingStatus(remainingTime) {
  if(remainingTime === 0){
    return 'Lasagna is done.' ;
  }else if(remainingTime > 0){
    return 'Not done, please wait.';
  }else if(!remainingTime) {
    return 'You forgot to set the timer.'
  }
}

export function preparationTime(layers, avgTime = 2) {
  const noOfLayers = layers.length;
  return noOfLayers*avgTime;
}

export function quantities(layers) {
  let n = 0; let s = 0;
  for(let i =0; i < layers.length; i++){
    if(layers[i] === 'noodles'){
      n += 1;
    }else if(layers[i] === 'sauce'){
      s += 1;
    }
  }
  return {
    noodles: n * 50,
    sauce: s * 0.2
  }
}

export function addSecretIngredient(array1, array2) {
  array2.push(array1[array1.length-1]);
}


export function scaleRecipe(recipe, portions) {
  const factor = portions / 2 ;
  let recipe2 = {};
  for(const prop in recipe){
    recipe2[prop] = recipe[prop] * factor;
  }  
  return recipe2;
}