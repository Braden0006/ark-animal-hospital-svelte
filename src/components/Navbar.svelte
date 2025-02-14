<script lang="ts">
	let menuActive: boolean = false;

	function toggleMenu() {
		menuActive = !menuActive;
	}
</script>

<nav class="navbar">
	<div class="navbar_items">
		<div>
			<enhanced:img
				src="$lib/assets/Ark-Animal-Hospital-logo.webp"
				alt="Image of a company logo"
				class="navbar-logo"
			/>
			<p class="navbar-logo-text">INDEPENDENTLY OWNED AND OPERATED</p>
		</div>

		<button on:click={toggleMenu} aria-label="Toggle menu">
			<div class="navbar-button">
				<div class={menuActive ? 'navbar-button-bar bar1' : 'navbar-button-bar'} id="bar1"></div>
				<div class={menuActive ? 'navbar-button-bar bar2' : 'navbar-button-bar'}></div>
				<div class={menuActive ? 'navbar-button-bar bar3' : 'navbar-button-bar'} id="bar3"></div>
			</div>
		</button>
	</div>

	<div
		class={menuActive ? 'navbar_mobile_dropdown_hidden show' : 'navbar_mobile_dropdown_hidden'}
		id="dropdown-menu"
	>
		<div class="navbar-menu">
			<h3 id="services-link">
				<a href="#services" on:click={toggleMenu}>Services</a>
			</h3>
			<h3 id="about-link">
				<a href="#about" on:click={toggleMenu}>About</a>
			</h3>
			<h3 id="finance-link">
				<a href="#finance" on:click={toggleMenu}>Finance Options</a>
			</h3>
			<h3 id="client-link">
				<a href="https://arkanimalhospital.bluerabbitrx.com/" on:click={toggleMenu}
					>Blue Rabbit Rx</a
				>
			</h3>
			<h3 id="contact-link">
				<a href="/contact-us" on:click={toggleMenu}>Contact Us</a>
			</h3>
		</div>
	</div>
</nav>

<nav class="navbar-laptop">
	<div class="navbar-laptop-container">
		<div>
			<enhanced:img
				src="$lib/assets/Ark-Animal-Hospital-logo.webp"
				alt="Image of a company logo"
				class="navbar-laptop-logo"
			/>
			<p class="navbar-laptop-owned">INDEPENDENTLY OWNED AND OPERATED</p>
		</div>

		<div class="navbar-laptop-link-container">
			<h3 id="services-link">
				<a href="#services">Services</a>
			</h3>
			<h3 id="about-link">
				<a href="#about">About</a>
			</h3>
			<h3 id="finance-link">
				<a href="#finance">Finance Options</a>
			</h3>
			<h3 id="client-link">
				<a href="https://arkanimalhospital.bluerabbitrx.com/">Blue Rabbit Rx</a>
			</h3>
			<h3 id="contact-link">
				<a href="/contact-us">Contact Us</a>
			</h3>
		</div>
	</div>
</nav>

<style>
	.navbar {
		background-color: #2d2d2d;
	}

	.navbar_items {
		width: 90vw;
		display: flex;
		margin: auto;
		padding: 1rem 0;
		justify-content: space-between;
		align-items: center;
	}

	.navbar-logo {
		height: 3rem;
		width: 3rem;
		border-radius: 10rem;
		margin-bottom: 0.375rem;
	}

	.navbar-logo-text {
		font-size: 0.65rem;
		color: white;
	}

	.navbar-button {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		z-index: 10;
		position: relative;
	}

	.navbar-button-bar {
		height: 2px;
		width: 24px;
		background-color: white;
		border-radius: 2rem;
		position: absolute;
		right: 0;
		transition: all 0.4s ease-in-out;
	}

	#bar1 {
		transform: translateY(8px);
	}

	#bar3 {
		transform: translateY(-8px);
	}

	.bar1 {
		transform: translateY(0px) !important;
		rotate: 45deg;
	}

	.bar2 {
		transform: translateX(-20px);
		background: transparent;
	}

	.bar3 {
		transform: translateY(0px) !important;
		rotate: -45deg;
	}

	.navbar-menu {
		width: 90vw;
		margin-left: auto;
		margin-right: auto;
		color: white;
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		font-weight: bold;
		font-size: 1.5rem;
	}

	.show {
		top: 0 !important;
	}

	.navbar_mobile_dropdown_hidden {
		position: fixed;
		height: 100%;
		width: 100%;
		background-color: #2d2d2d;
		transition: all 0.4s ease-in-out;
		padding: 9rem 2rem;
		top: -100%;
	}

	.navbar-laptop {
		background-color: #2d2d2d;
		display: none;
	}

	.navbar-laptop-container {
		width: 90vw;
		display: flex;
		margin-left: auto;
		margin-right: auto;
		padding: 1.5rem 0;
		justify-content: space-between;
	}

	.navbar-laptop-logo {
		height: 3rem;
		width: 3rem;
		border-radius: 10rem;
		margin-bottom: 0.375rem;
	}

	.navbar-laptop-owned {
		font-size: 0.65rem;
		color: white;
	}

	.navbar-laptop-link-container {
		color: white;
		display: flex;
		gap: 1.5rem;
		font-weight: bold;
		align-items: center;
	}

	@media (width >= 64rem) {
		.navbar {
			display: none;
		}

		.navbar-laptop {
			display: block;
		}
	}
</style>
