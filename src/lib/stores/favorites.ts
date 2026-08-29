import { writable } from 'svelte/store';

export interface FavoriteRecipe {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    strCategory: string;
    strArea: string;
}

const stored =
    typeof localStorage !== 'undefined'
        ? localStorage.getItem('favorites')
        : null;

const initial: FavoriteRecipe[] =
    stored ? JSON.parse(stored) : [];

export const favorites =
    writable<FavoriteRecipe[]>(initial);

favorites.subscribe((value) => {
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem(
            'favorites',
            JSON.stringify(value)
        );
    }
});