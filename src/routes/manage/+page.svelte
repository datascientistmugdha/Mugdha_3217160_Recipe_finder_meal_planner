<script lang="ts">
	let recipeName = $state('');
	let category = $state('');
	let cuisine = $state('');
	let imageUrl = $state('');
	let instructions = $state('');
	let youtubeLink = $state('');
	let tags = $state('');
	let showForm = $state(false);
	let ingredients = $state([
		{ ingredient: '', amount: '' }
	]);

	function addIngredient() {
		ingredients = [
			...ingredients,
			{ ingredient: '', amount: '' }
		];
	}

	function removeIngredient(index: number) {
		ingredients = ingredients.filter(
			(_, i) => i !== index
		);
	}

	function saveRecipe() {
		const recipe = {
			recipeName,
			category,
			cuisine,
			imageUrl,
			instructions,
			youtubeLink,
			tags,
			ingredients
		};

		console.log(recipe);

		alert('Recipe Saved Successfully!');
	}
</script>
{#if !showForm}
<!-- My Recipes Page -->
{:else}
<!-- Recipe Form Page -->
<h1>Write a Recipe</h1>
{/if}
{#if !showForm}
<div class="page">

	<div class="header">
		<div>
			<h1>My Recipes</h1>

			<p>
				Recipes you have written yourself.
				They live in browser storage.
			</p>

			<p>0 recipes</p>
		</div>

		<button
			class="new-btn"	onclick={() => (window.location.href = '/add-recipe')}>
			New Recipe
		</button>
	</div>

	<div class="empty-card">
		<div class="icon">📝</div>

		<h2>You have not added a recipe yet</h2>

		<p>
			Add recipes you actually cook and use
			them in favourites and planner.
		</p>

		<button
			class="primary-btn"	onclick={() => window.location.href = '/add-recipe'}
		>
			Write your first recipe
		</button>
	</div>

</div>
{:else}

<div class="page">

	<div class="breadcrumb">
		My Recipes / New Recipe
	</div>

	<h1>Write a Recipe</h1>

	<p class="subtitle">
		Only the name, category, cuisine,
		ingredient and instructions are required.
	</p>

	<div class="section">

		<h3>THE BASICS</h3>

		<label>Recipe Name *</label>
		<input bind:value={recipeName} />

		<div class="grid-2">

			<div>
				<label>Category *</label>

				<input
					placeholder="e.g. Dessert"
					bind:value={category}
				/>
			</div>

			<div>
				<label>Cuisine *</label>

				<input
					placeholder="e.g. Italian"
					bind:value={cuisine}
				/>
			</div>

		</div>

		<label>Image URL</label>

		<input
			placeholder="https://..."
			bind:value={imageUrl}
		/>

	</div>

	<div class="section">

		<h3>INGREDIENTS</h3>

		{#each ingredients as item, index (index)}

			<div class="ingredient-row">

				<input
					placeholder="Ingredient"
					bind:value={item.ingredient}
				/>

				<input
					placeholder="Amount"
					bind:value={item.amount}
				/>

				<button
					class="remove-btn"
					onclick={() => removeIngredient(index)}
				>
					−
				</button>

			</div>

		{/each}

		<button
			class="secondary-btn"
			onclick={addIngredient}
		>
			Add Ingredient
		</button>

	</div>

	<div class="section">

		<h3>METHOD</h3>

		<label>Instructions *</label>

		<textarea
			rows="8"
			bind:value={instructions}
			placeholder="Describe each step..."
		></textarea>

		<div class="grid-2">

			<div>
				<label>YouTube Link</label>

				<input
					placeholder="https://youtube.com/..."
					bind:value={youtubeLink}
				/>
			</div>

			<div>
				<label>Tags</label>

				<input
					placeholder="weeknight, quick"
					bind:value={tags}
				/>
			</div>

		</div>

	</div>

	<div class="actions">

		<button
			class="secondary-btn"
			onclick={() => showForm = false}
		>
			Cancel
		</button>

		<button
			class="primary-btn"
			onclick={saveRecipe}
		>
			Save Recipe
		</button>

	</div>

</div>
{/if}

<style>
	.page {
		padding-top: 10px;
		padding-left: 40px;
		padding-right: 40px;
		padding-bottom: 40px;
	}

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	h1 {
		font-size: 3rem;
		margin-bottom: 10px;
	}

	.empty-card {
		margin-top: 40px;
		min-height: 400px;
		border: 1px solid #333;
		border-radius: 20px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		text-align: center;
		padding: 30px;
		background: #171824;
	}

	.icon {
		font-size: 48px;
		margin-bottom: 20px;
	}

	.section {
		background: #171824;
		padding: 25px;
		border-radius: 20px;
		margin-top: 25px;
	}

	.grid-2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
	}

	input,
	textarea {
		width: 100%;
		padding: 14px;
		border-radius: 10px;
		border: 1px solid #444;
		background: #22253a;
		color: white;
		margin-top: 8px;
		margin-bottom: 20px;
	}

	.ingredient-row {
		display: grid;
		grid-template-columns: 1fr 1fr 50px;
		gap: 15px;
		margin-bottom: 15px;
	}

	.secondary-btn,
	.remove-btn {
		background: transparent;
		border: 1px solid #444;
		color: white;
		padding: 12px 16px;
		border-radius: 12px;
		cursor: pointer;
	}

	.actions {
		display: flex;
		gap: 15px;
		margin-top: 25px;
	}
	.new-btn {
    background: #ff8357;
    color: white;
    border: none;
    padding: 14px 28px;
    border-radius: 14px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
}

.new-btn:hover {
    background: #ff996e;
}
</style>