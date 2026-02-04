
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
    name: 'Hugo Spritz',
    isPro: true,
    ingredients: [
      {
        name: 'Prosecco',
        mlPerDrink: 90,
        bottleSize: 750,
        unit: 'ml',
      },
      {
        name: 'Elderflower Syrup',
        mlPerDrink: 30,
        bottleSize: 500,
        unit: 'ml',
      },
      {
        name: 'Soda',
        mlPerDrink: 60,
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
    id: 'mojito',
    name: 'Mojito',
    isPro: true,
    ingredients: [
      {
        name: 'Hvit Rom',
        mlPerDrink: 50,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Limejuice',
        mlPerDrink: 30,
        bottleSize: 500,
        unit: 'ml',
      },
      {
        name: 'Sukkersirup',
        mlPerDrink: 20,
        bottleSize: 500,
        unit: 'ml',
      },
      {
        name: 'Soda',
        mlPerDrink: 80,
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
    id: 'vodka-soda',
    name: 'Vodka Soda',
    isPro: true,
    ingredients: [
      {
        name: 'Vodka',
        mlPerDrink: 50,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Soda',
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
    id: 'whiskey-sour',
    name: 'Whiskey Sour',
    isPro: true,
    ingredients: [
      {
        name: 'Whiskey',
        mlPerDrink: 60,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Sitronjuice',
        mlPerDrink: 30,
        bottleSize: 500,
        unit: 'ml',
      },
      {
        name: 'Sukkersirup',
        mlPerDrink: 20,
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
    id: 'espresso-martini',
    name: 'Espresso Martini',
    isPro: true,
    ingredients: [
      {
        name: 'Vodka',
        mlPerDrink: 50,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Kaffelikør',
        mlPerDrink: 30,
        bottleSize: 700,
        unit: 'ml',
      },
      {
        name: 'Espresso',
        mlPerDrink: 30,
        bottleSize: 1000,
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
];
