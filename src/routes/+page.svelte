<script lang="ts">
	import { onMount } from 'svelte';
	import { favorites } from '$lib/stores/favorites';
	import { planner } from '$lib/stores/planner';
	import type { Day } from '$lib/stores/planner';

	interface Recipe {
		idMeal: string;
		strMeal: string;
		strMealThumb: string;
		strCategory: string;
		strArea: string;
	}

	let recipes = $state<Recipe[]>([]);
	let searchTerm = $state('');
	let category = $state('');
	let cuisine = $state('');
	let showPlannerModal = $state(false);
	let selectedRecipe = $state<Recipe | null>(null);
	let selectedDay = $state<Day>('Monday');
	let selectedMeal = $state('Breakfast');
	let message = $state('');
	
	onMount(async () => {
    try {
        const response = await fetch(
            'https://www.themealdb.com/api/json/v1/1/search.php?s='
        );

        const data = await response.json();

        console.log('API Response:', data);

        recipes = data.meals || [];
        console.log('Recipes:', recipes);
        console.log('Count:', recipes.length);
    } catch (error) {
        console.error('Fetch Error:', error);
    }
});
   const visibleRecipes = $derived(
    recipes.filter((recipe) => {
        const matchesSearch = recipe.strMeal
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            category === '' ||
            recipe.strCategory === category;

        const matchesCuisine =
            cuisine === '' ||
            recipe.strArea === cuisine;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesCuisine
        );
    })
);

	const categories = [
		'Beef',
		'Chicken',
		'Dessert',
		'Seafood',
		'Vegetarian'
	];

	const cuisines = [
		'American',
		'British',
		'Canadian',
		'Chinese',
		'Indian',
		'Italian'
	];

	function addToFavorites(recipe: Recipe) {
    favorites.update((items) => {
        const exists = items.some(
            (item) => item.idMeal === recipe.idMeal
        );

        if (exists) {
            message = 'Recipe is already in favourites!';

            setTimeout(() => {
                message = '';
            }, 3000);

            return items;
        }

        message =
            `${recipe.strMeal} has been added to favourites!`;

        setTimeout(() => {
            message = '';
        }, 3000);

        return [
            ...items,
            {
                idMeal: recipe.idMeal,
                strMeal: recipe.strMeal,
                strMealThumb: recipe.strMealThumb,
                strCategory: recipe.strCategory ?? '',
                strArea: recipe.strArea ?? ''
            }
        ];
    });
}

	function openPlannerModal(recipe: Recipe) {
    console.log('Button clicked');

    selectedRecipe = recipe;
    showPlannerModal = true;

    console.log(showPlannerModal);
}
function saveToPlanner() {
    if (!selectedRecipe) return;

    planner.addRecipe(
        selectedDay,
        {
            ...selectedRecipe,
            mealType: selectedMeal
        }
    );

    message =
        `${selectedRecipe.strMeal} has been added to the planner!`;

    setTimeout(() => {
        message = '';
    }, 3000);

    showPlannerModal = false;
}
</script>
<div class="discover">
	<div class="hero">
	
		<div>
			<h1>Discover Recipes</h1>

			<p>
				Search recipes, filter by category or
				cuisine, and add them to favourites
				or your planner.
			</p>
		</div>

		<button class="add-btn" onclick={() => (window.location.href = '/add-recipe')}>
			Add Your Own Recipe
		</button>
	</div>
	{#if message}
	<div class="success-message">{message}</div>
	{/if}
	{#if message}
    <div class="toast-message">
        {message}
    </div>
	{/if}

	<div class="filters">
		<div class="field">
			<label>Search</label>

			<input
				type="text"
				placeholder="Search recipes..."
				bind:value={searchTerm}
			/>
		</div>

		<div class="field">
			<label>Category</label>

			<select bind:value={category}>
				<option value="">
					All Categories
				</option>

				{#each categories as item (item)}
					<option value={item}>
						{item}
					</option>
				{/each}
			</select>
		</div>

		<div class="field">
			<label>Cuisine</label>

			<select bind:value={cuisine}>
				<option value="">
					All Cuisines
				</option>

				{#each cuisines as item (item)}
					<option value={item}>
						{item}
					</option>
				{/each}
			</select>
		</div>
	</div>
	<div class="recipe-grid">
		{#each visibleRecipes as recipe(recipe.idMeal)}
			<div class="card">
				<img src={recipe.strMealThumb} alt={recipe.strMealThumb}/>

				<div class="content">
					<h3>{recipe.strMeal}</h3>

					<div class="tags">
						<span>
							{recipe.strCategory}
						</span>

						<span>
							{recipe.strArea}
						</span>
					</div>

					<div class="actions">
						<button
							class="fav"
							onclick={() => addToFavorites(recipe)}
						>
							❤️ Favourite
							
						</button>
						
						<button class="planner-btn"  onclick={() => openPlannerModal(recipe)}>
							📅 Add to Plan
						</button>
					
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>
{#if showPlannerModal}
    <div class="modal-overlay">
        <div class="modal">
            <h2>Add To Weekly Plan</h2>

            <p>{selectedRecipe?.strMeal}</p>

            <select bind:value={selectedDay}>
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
                <option>Sunday</option>
            </select>
			<h3>Meal</h3>

<div class="meal-buttons">
    <button
        class:selected={selectedMeal === 'Breakfast'}
        class="meal-option"
        onclick={() => selectedMeal = 'Breakfast'}
    >
        Breakfast
    </button>

    <button
        class:selected={selectedMeal === 'Lunch'}
        class="meal-option"
        onclick={() => selectedMeal = 'Lunch'}
    >
        Lunch
    </button>

    <button
        class:selected={selectedMeal === 'Dinner'}
        class="meal-option"
        onclick={() => selectedMeal = 'Dinner'}
    >
        Dinner
    </button>
</div>
            <button  class="cancel-btn"  onclick={() => 
			{ message = 'Recipe was not added to the planner';
			setTimeout(() => {message = '';}, 3000);

        showPlannerModal = false;
    }}
>
    Cancel
</button>
			<button class="save-btn" onclick={saveToPlanner}>
				Add To Plan
			</button>
        </div>
    </div>
{/if}
<style>
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.7);

    display: flex;
    justify-content: center;
    align-items: center;

    z-index: 999;
}

.modal {
    width: 500px;
    background: #171824;
    padding: 25px;
    border-radius: 20px;
    border: 1px solid #2d314d;
}

.modal select {
    width: 100%;
    padding: 12px;
    border-radius: 10px;
}

.cancel-btn {
    background: #dc3545;
    border: 1px solid #666;
    color: white;
    padding: 10px 20px;
    border-radius: 10px;
    cursor: pointer;
}

.save-btn {
    background: #28a745;
    border: none;
    color: white;
    padding: 10px 20px;
    border-radius: 10px;
    cursor: pointer;
}
	.discover {
		padding: 40px;
	}

	.hero {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30px;
	}

	h1 {
		margin-bottom: 20px;
	}

	.add-btn {
		background: #ff8357;
		border: none;
		padding: 12px 20px;
		border-radius: 12px;
		cursor: pointer;
	}

	.filters {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
		margin-bottom: 30px;
	}

	.field {
		display: flex;
		flex-direction: column;
	}

	input,
	select {
		padding: 12px;
		border-radius: 10px;
	}

	.recipe-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
		gap: 20px;
	}

	.card {
		background: #171824;
		border-radius: 20px;
		overflow: hidden;
	}

	.card img {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
}

	.content {
		padding: 15px;
	}

	.tags {
		display: flex;
		gap: 10px;
		margin: 10px 0;
	}

	.tags span {
		background: #24263a;
		padding: 5px 12px;
		border-radius: 20px;
	}

	.actions {
		display: flex;
		gap: 10px;
	}

	.fav {
		background: #ff8357;
		border: none;
		padding: 10px;
		border-radius: 10px;
		cursor: pointer;
		flex: 1;
	}

	.planner-btn {
		background: #ffd166;
		border: none;
		padding: 10px;
		border-radius: 10px;
		cursor: pointer;
		flex: 1;
	}
	.meal-buttons {
    display: flex;
    gap: 10px;
    margin-top: 15px;
    margin-bottom: 20px;
}

.meal-option {
    flex: 1;
    padding: 12px;
    border-radius: 10px;
    background: #22253a;
    color: white;
    border: 1px solid #444;
}

.meal-option.selected {
	background: #ff8357;
	color: white;
}
.success-message {
	position: fixed;
	top: 20px;
	right: 20px;
	background: #28a745;
	color: white;
	padding: 12px 20px;
	border-radius: 10px;
	z-index: 1000;
	font-weight: 600;
	box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}
.toast-message {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #28a745;
    color: white;
    padding: 12px 20px;
    border-radius: 10px;
    font-weight: 600;
    z-index: 1000;
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

</style>