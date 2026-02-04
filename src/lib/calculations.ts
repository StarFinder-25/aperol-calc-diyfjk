
// Calculation helpers for AperolCalc

import { Ingredient } from './drinkRecipes';

export interface CalculationResult {
  ingredientName: string;
  totalMl: number;
  bottles: number;
  unit: string;
  estimate?: string;
}

export function calculateIngredients(
  people: number,
  drinksPerPerson: number,
  ingredients: Ingredient[],
  roundUpBottles: boolean = true
): CalculationResult[] {
  const totalDrinks = people * drinksPerPerson;

  return ingredients.map((ingredient) => {
    if (ingredient.unit === 'estimate') {
      // Special handling for ice
      const handfuls = totalDrinks;
      const handfulText = handfuls === 1 ? 'håndfull' : 'håndfuller';
      return {
        ingredientName: ingredient.name,
        totalMl: 0,
        bottles: 0,
        unit: 'estimate',
        estimate: `ca ${handfuls} ${handfulText}`,
      };
    }

    const totalMl = ingredient.mlPerDrink * totalDrinks;
    const exactBottles = totalMl / ingredient.bottleSize;
    const bottles = roundUpBottles ? Math.ceil(exactBottles) : exactBottles;

    return {
      ingredientName: ingredient.name,
      totalMl,
      bottles,
      unit: ingredient.unit,
    };
  });
}

export function formatBottleCount(bottles: number): string {
  if (bottles === Math.floor(bottles)) {
    return `${bottles}`;
  }
  return bottles.toFixed(1);
}
