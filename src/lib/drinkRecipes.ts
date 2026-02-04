
// Drink recipe definitions for AperolCalc

export interface Ingredient {
  name: string;
  mlPerDrink: number;
  bottleSize: number; // in ml
  unit: string; // 'ml' or 'estimate'
}

export interface DrinkRecipe {
  id: string;
  name: string;
  isPro: boolean;
  ingredients: Ingredient[];
}

export const drinkRecipes: DrinkRecipe[] = [
  {
    id: 'aperol-spritz',
    name: 'Aperol Spritz (3-2-1)',
    isPro: false,
    ingredients: [
      {
        name: 'Prosecco',
        mlPerDrink: 90,
        bottleSize: 750,
        unit: 'ml',
      },
      {
        name: 'Aperol',
        mlPerDrink: 60,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Soda',
        mlPerDrink: 30,
        bottleSize: 500,
        unit: 'ml',
      },
      {
        name: 'Is',
        mlPerDrink: 0,
        bottleSize: 0,
        unit: 'estimate',
      },
    ],
  },
  {
    id: 'gin-tonic',
    name: 'Gin & Tonic (standard)',
    isPro: false,
    ingredients: [
      {
        name: 'Gin',
        mlPerDrink: 50,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Tonic Water',
        mlPerDrink: 150,
        bottleSize: 500,
        unit: 'ml',
      },
      {
        name: 'Is',
        mlPerDrink: 0,
        bottleSize: 0,
        unit: 'estimate',
      },
    ],
  },
  {
    id: 'hugo-spritz',
    name: 'Hugo Spritz (PRO)',
    isPro: true,
    ingredients: [],
  },
  {
    id: 'mojito',
    name: 'Mojito (PRO)',
    isPro: true,
    ingredients: [],
  },
  {
    id: 'vodka-soda',
    name: 'Vodka Soda (PRO)',
    isPro: true,
    ingredients: [],
  },
  {
    id: 'whiskey-sour',
    name: 'Whiskey Sour (PRO)',
    isPro: true,
    ingredients: [],
  },
  {
    id: 'espresso-martini',
    name: 'Espresso Martini (PRO)',
    isPro: true,
    ingredients: [],
  },
];
