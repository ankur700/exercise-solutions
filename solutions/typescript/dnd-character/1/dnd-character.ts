interface Ability {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number
}

const Abilities = ["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"];

export class DnDCharacter {
  public strength: number;
  private dexterity: number;
  private constitution: number;
  private intelligence: number;
  private wisdom: number;
  private charisma: number;
  private hitpoints: number

  constructor(){
      this.strength = DnDCharacter.generateAbilityScore();
      this.dexterity = DnDCharacter.generateAbilityScore();
      this.constitution = DnDCharacter.generateAbilityScore();
      this.intelligence = DnDCharacter.generateAbilityScore();
      this.wisdom = DnDCharacter.generateAbilityScore();
      this.charisma = DnDCharacter.generateAbilityScore();
      this.hitpoints = 10 + DnDCharacter.getModifierFor(this.constitution);
  }


  public static generateAbilityScore(): number {
    const rolls = [0,0,0,0].map(() => Math.floor((Math.random() * 6) + 1));
    let result = rolls.sort().slice(1).reduce((acc, initial) => acc + initial, 0)
    return result;
  }

  public static getModifierFor(abilityValue: number): number {
    if(abilityValue < 3){
      throw new Error('Ability scores must be at least 3')
    }else if(abilityValue > 18){
      throw new Error('Ability scores at most can be 18')
    }else {
      return Math.floor((abilityValue -10) / 2)
    }
  }
}
