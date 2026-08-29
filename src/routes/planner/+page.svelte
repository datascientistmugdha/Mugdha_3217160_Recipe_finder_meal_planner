<script lang="ts">
    import { planner } from '$lib/stores/planner';
    import type { PlannerWeek, Day } from '$lib/stores/planner';

    let week: PlannerWeek = $state({
        Monday: [],
        Tuesday: [],
        Wednesday: [],
        Thursday: [],
        Friday: [],
        Saturday: [],
        Sunday: []
    });

    const days: Day[] = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
    ];
	

    planner.subscribe((data) => {
        week = data;
    });
</script>

<h1>Weekly Planner</h1>
<div class="week-grid">
{#each days as day (day)}
    <div class="day-card">

        <div class="day-header">
            <h2>{day}</h2>

            <span>
                {week[day].length}/3
            </span>
        </div>

        <div class="meal-slot">
            <h4>BREAKFAST</h4>

            {#each week[day].filter(
                (recipe) => recipe.mealType === 'Breakfast'
            ) as recipe (recipe.idMeal)}

                <div class="recipe-box">

                    <img src={recipe.strMealThumb} alt={recipe.strMealThumb}/>
					<div class ="recipe-info"><p>{recipe.strMeal}</p></div>
                </div>

            {/each}
        </div>

        <div class="meal-slot">
            <h4>LUNCH</h4>

            {#each week[day].filter(
                (recipe) => recipe.mealType === 'Lunch'
            ) as recipe (recipe.idMeal)}

                <div class="recipe-box">
				    <img src={recipe.strMealThumb} alt={recipe.strMealThumb}/>
					<div class ="recipe-info"><p>{recipe.strMeal}</p></div>
                </div>

            {/each}
        </div>

        <div class="meal-slot">
            <h4>DINNER</h4>

            {#each week[day].filter(
                (recipe) => recipe.mealType === 'Dinner'
            ) as recipe (recipe.idMeal)}

                <div class="recipe-box">
                    <img src={recipe.strMealThumb} alt={recipe.strMealThumb}/>
					<div class ="recipe-info"><p>{recipe.strMeal}</p></div>
                </div>

            {/each}
        </div>

    </div>
{/each}
</div>
<style>

.week-grid {
    display: grid;
    grid-template-columns: repeat(
        auto-fit,
        minmax(250px, 1fr)
    );
    gap: 20px;

    margin-top: 30px;
}

.day-card {
    background: #171824;
    border-radius: 20px;
    padding: 20px;
    min-height: 300px;
}
.week-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
.week-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}
.day-header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    margin-bottom: 20px;
}

.meal-slot {
    background: #24263a;
    border-radius: 12px;
    padding: 10px;
    margin-bottom: 12px;
}

.meal-slot h4 {
    font-size: 12px;
    color: #aeb3d1;
    margin-bottom: 8px;
}

.recipe-box {
    display: flex;
    align-items: center;
    gap: 12px;

    background: #2a2d45;
    padding: 10px;
    border-radius: 12px;
    margin-top: 10px;
}

.recipe-box img {
    width: 50px;
    height: 50px;
    object-fit: cover;
    border-radius: 8px;
}

.recipe-info p {
    margin: 0;
    color: white;
    font-size: 14px;
    font-weight: 500;
}

</style>