<script lang="ts">
	let { children } = $props();
</script>

<nav class="navbar">
	<div class="logo">
		🍴 My RecipeFinder
	</div>

	<div class="nav-links">
		<button class ="fav" onclick={() => window.location.href = '/'}>🏠 Home</button>
		<button class ="fav" onclick={() => window.location.href = '/favorites'}>❤️ Favourites</button>
		<button class ="fav" onclick={() => window.location.href = '/planner'}>📅 Planner</button>
		<button class ="fav" onclick={() => window.location.href = '/manage'}>🍽️ My Recipes</button>
	</div>
	
</nav>

<main>
	{@render children()}
</main>

<footer class="footer">
	<p>Recipe Finder & Meal Planner</p>
</footer>

<style>
	:global(body) {
		margin: 0;
		font-family: Inter, Arial, sans-serif;
		background: #0b0b14;
		color: white;
	}

	.navbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 16px 32px;
		background: #171824;
		border-bottom: 1px solid #2b2d42;
	}

	.logo {
		font-size: 28px;
		font-weight: bold;
		color: #ff7e52;
	}

	.nav-links {
		display: flex;
		gap: 15px;
		align-items: center;
	}

	main {
		min-height: calc(100vh - 140px);
		padding: 20px;
	}

	.footer {
		background: #171824;
		border-top: 1px solid #2b2d42;
		text-align: center;
		padding: 20px;
		color: #b4b4b4;
	}
	.fav {
		background: #ff8357;
		border : none;
		border-radius: 10px;
		padding: 15px 32px;
		text-align: center;
		text-decoration: none;
		display: inline-block;
		font-size: 20px;
		margin: 4px 2px;
		cursor: pointer;
	}

	@media (max-width: 768px) {
		.navbar {
			flex-direction: column;
			gap: 15px;
		}

		.nav-links {
			flex-wrap: wrap;
			justify-content: center;
		}
	}
</style>