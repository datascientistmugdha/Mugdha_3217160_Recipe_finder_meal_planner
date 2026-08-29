import { writable } from 'svelte/store';

export type Day =
    | 'Monday'
    | 'Tuesday'
    | 'Wednesday'
    | 'Thursday'
    | 'Friday'
    | 'Saturday'
    | 'Sunday';

export interface Recipe {
    idMeal: string;
    strMeal: string;
    strMealThumb: string;
    mealType?: string;
}

export interface PlannerWeek {
    Monday: Recipe[];
    Tuesday: Recipe[];
    Wednesday: Recipe[];
    Thursday: Recipe[];
    Friday: Recipe[];
    Saturday: Recipe[];
    Sunday: Recipe[];
}

const initialWeek: PlannerWeek = {
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: []
};

function createPlanner() {
    const { subscribe, update } =
        writable<PlannerWeek>(initialWeek);

    return {
        subscribe,

        addRecipe(day: Day, recipe: Recipe) {
            update((week) => {
                week[day].push(recipe);
                return week;
            });
        },

        removeRecipe(day: Day, idMeal: string) {
            update((week) => {
                week[day] = week[day].filter(
                    (recipe: Recipe) =>
                        recipe.idMeal !== idMeal
                );

                return week;
            });
        },

        clearDay(day: Day) {
            update((week) => {
                week[day] = [];
                return week;
            });
        }
    };
}

export const planner = createPlanner();