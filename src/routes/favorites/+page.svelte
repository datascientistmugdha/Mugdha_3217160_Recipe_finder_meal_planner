<script lang="ts">
	import { favorites } from '$lib/stores/favorites';

	interface FavoriteRecipe {
		idMeal: string;
		strMeal: string;
		strMealThumb: string;
		strCategory: string;
		strArea: string;
	}

	let favRecipes = $state<FavoriteRecipe[]>([]);
	let message = $state('');

	favorites.subscribe((data: FavoriteRecipe[]) => {
		favRecipes = data;
	});
	function removeFromFavorites(idMeal: string, mealName: string) {
    favorites.update((items) =>
        items.filter(
            (item) => item.idMeal !== idMeal
        )
    );

    message = `${mealName} has been removed from favourites`;

    setTimeout(() => {
        message = '';
    }, 3000);
}
</script>

<div class="container">
{#if message}
    <div class="toast-message">
        {message}
    </div>
{/if}
	<h1>Favourites</h1>

	{#if favRecipes.length === 0}
		<div class="empty-state">
			<h2>No favourites yet</h2>

			<p>
				Start exploring recipes and save your favourites.
			</p>
			<button class="discover-btn" onclick={() => (window.location.href = '/')}>
				Browse Recipes
			</button>

		</div>
	{:else}
		<div class="recipe-grid">
			{#each favRecipes as recipe (recipe.idMeal)}
				<div class="card">
						<img src={recipe.strMealThumb} alt={recipe.strMealThumb}/>

					<div class="content">
						<h3>{recipe.strMeal}</h3>

						<div class="tags">
							<span>{recipe.strCategory}</span>
							<span>{recipe.strArea}</span>
						</div>

						<button class = remove-btn 
						onclick={() => removeFromFavorites(recipe.idMeal,recipe.strMeal)}>
						 Remove
						</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<style>
	.container {
		padding: 40px;
	}

	h1 {
		font-size: 48px;
		margin-bottom: 20px;
	}

	.empty-card {
		background: #171824;
		border: 1px solid #2b2d42;
		border-radius: 20px;
		padding: 50px;
		text-align: center;
	}

	.recipe-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
		gap: 20px;
	}

	.card {
		background: #171824;
		border: 1px solid #2b2d42;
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
		padding: 20px;
	}

	.content h3 {
		margin-bottom: 12px;
	}

	.tags {
		display: flex;
		gap: 10px;
		margin-bottom: 15px;
	}

	.tags span {
		background: #24263a;
		padding: 6px 12px;
		border-radius: 20px;
		font-size: 12px;
	}

	.remove-btn {
		width: 100%;
		padding: 12px;
		border: none;
		border-radius: 10px;
		background: #ff8357;
		font-weight: 600;
		cursor: pointer;
	}
	.toast-message {
    position: fixed;
    top: 20px;
    right: 20px;
    background: #dc3545;
    color: white;
    padding: 12px 20px;
    border-radius: 10px;
    font-weight: 600;
    z-index: 1000;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}
.empty-state {
    text-align: center;
}

.discover-btn {
    display: inline-block;
    margin-top: 20px;
    padding: 12px 24px;
    background: #ff8357;
    color: white;
    text-decoration: none;
    border-radius: 12px;
    font-weight: 600;
    transition: 0.2s;
}

.discover-btn:hover {
    background: #ff996e;
}

</style>