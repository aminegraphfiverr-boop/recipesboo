export interface Category {
  name: string;
  imageUrl: string;
  sheetUrl: string;
}

export interface Recipe {
  title: string;
  imageUrl: string;
  ingredients: string;
  method: string;
  tips: string;
  prepTime: string;
  videoUrl?: string;
}

export type Page = 'categories' | 'recipes' | 'recipeDetail' | 'privacy' | 'contact' | 'favorites';
