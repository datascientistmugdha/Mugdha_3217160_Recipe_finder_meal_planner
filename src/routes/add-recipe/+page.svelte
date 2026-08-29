<script lang="ts">
	let recipeName = $state('');
	let category = $state('');
	let cuisine = $state('');
	let imageUrl = $state('');
	let instructions = $state('');
	let youtubeLink = $state('');
	let tags = $state('');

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
		alert('Recipe saved successfully!');
	}
</script>

<div class="breadcrumb">

	<div class="breadcrumb-link" onclick={() => (window.location.href = '/')}>
		🏠 Discover 
        <span>/ Add Recipe</span>
	</div>

	<h1>Add Your Own Recipe</h1>

	<p class="subtitle">
		Create and save your favorite recipes.
	</p>

	<div class="section">

		<h3>Recipe Details</h3>

		<label>Recipe Name</label>
		<input bind:value={recipeName} />

		<div class="grid">
			<div>
				<label>Category</label>
				<input bind:value={category} />
			</div>

			<div>
				<label>Cuisine</label>
				<input bind:value={cuisine} />
			</div>
		</div>

		<label>Image URL</label>
		<input bind:value={imageUrl} />

	</div>

	<div class="section">

		<h3>Ingredients</h3>

		{#each ingredients as item, index (index)}
			<div class="ingredient-row">

				<input
					placeholder="Ingredient"
					bind:value={item.ingredient}
				/>

				<input
					placeholder="Quantity"
					bind:value={item.amount}
				/>

				<button
					class="remove-btn"
					onclick={() => removeIngredient(index)}
				>
					✕
				</button>

			</div>
		{/each}

		<button
			class="secondary-btn"
			onclick={addIngredient}
		>
			+ Add Ingredient
		</button>

	</div>

	<div class="section">

		<h3>Instructions</h3>

		<textarea
			rows="8"
			bind:value={instructions}
		/>

		<label>YouTube Link</label>
		<input bind:value={youtubeLink} />

		<label>Tags</label>
		<input bind:value={tags} />

	</div>

	<div class="actions">

		<button
			class="cancel-btn"
			onclick={() => history.back()}
		>
			Cancel
		</button>

		<button
			class="save-btn"
			onclick={saveRecipe}
		>
			Save Recipe
		</button>

	</div>

</div>

<style>
.page {
	padding: 40px;
	max-width: 1200px;
	margin: auto;
}

.breadcrumb-link {
    color: #ff8357;
}

.breadcrumb-link:hover {    
    cursor: pointer;
    text-decoration: underline;
}

.subtitle {
	margin-bottom: 30px;
	color: #bbb;
}

.section {
	background: #171824;
	padding: 30px;
	border-radius: 24px;
	margin-bottom: 30px;
}

.section h3 {
	margin-bottom: 25px;
}

.grid {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	column-gap: 30px;
	row-gap: 20px;
	margin-top: 15px;
}

label {
	display: block;
	margin-top: 15px;
	margin-bottom: 8px;
}

input,
textarea{
	width: 100%;
	padding: 14px;
	border-radius: 12px;
	border: 1px solid #444;
	background: #24263a;
	color: white;
	box-sizing: border-box;
}

.ingredient-row {
	display: grid;
	grid-template-columns: 2fr 2fr 70px;
	gap: 20px;
	align-items: center;
	margin-bottom: 15px;
}

.remove-btn {
	background: #dc3545;
	color: white;
	border: none;
	border-radius: 10px;
	cursor: pointer;
}

.secondary-btn {
	background: #24263a;
	color: white;
	border: 1px solid #444;
	padding: 10px 20px;
	border-radius: 10px;
	cursor: pointer;
}

.actions {
	display: flex;
	justify-content: flex-end;
	gap: 15px;
}

.cancel-btn {
	background: transparent;
	border: 1px solid #666;
	color: white;
	padding: 12px 24px;
	border-radius: 10px;
	cursor: pointer;
}

.save-btn {
	background: #ff8357;
	color: white;
	border: none;
	padding: 12px 24px;
	border-radius: 10px;
	cursor: pointer;
}
</style>
