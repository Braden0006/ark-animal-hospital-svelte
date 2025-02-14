<script lang="ts">
	let menuActive: boolean = false;

	function toggleMenu() {
		menuActive = !menuActive;
	}
</script>

<nav class="bg-dark-grey lg:hidden">
	<div class="@container w-90vw flex mx-auto py-4 justify-between">
		<div>
			<enhanced:img
				src="$lib/assets/Ark-Animal-Hospital-logo.webp"
				alt="Image of a company logo"
				class="h-12 w-12 rounded-full mb-1.5"
			/>
			<p class="text-[0.65rem] text-white">INDEPENDENTLY OWNED AND OPERATED</p>
		</div>

		<button
			type="button"
			aria-label="Open menu"
			class="flex flex-col justify-center gap-[0.4rem] z-10"
			on:click={toggleMenu}
		>
			<div
				class={menuActive
					? 'h-2px w-24px bg-white rounded-4xl translate-y-[8px] rotate-[-45deg] transition-all duration-[0.4s] ease-in-out'
					: 'h-2px w-24px bg-white rounded-4xl translate-y-0 rotate-0 transition-all duration-[0.4s] ease-in-out'}
			></div>
			<div
				class={menuActive
					? 'h-2px w-24px translate-x-[-20px] transition-all duration-[0.4s] ease-in-out bg-transparent'
					: 'h-2px w-24px bg-white rounded-4xl translate-x-0 transition-all duration-[0.4s] ease-in-out'}
			></div>
			<div
				class={menuActive
					? 'h-2px w-24px bg-white rounded-4xl translate-y-[-8px] rotate-[45deg] transition-all duration-[0.4s] ease-in-out'
					: 'h-2px w-24px bg-white rounded-4xl translate-y-0 rotate-0 transition-all duration-[0.4s] ease-in-out'}
			></div>
		</button>
	</div>

	<div
		class={menuActive ? 'navbar_mobile_dropdown_show' : 'navbar_mobile_dropdown_hidden'}
		id="dropdown-menu"
	>
		<div class="w-90vw mx-auto text-white flex flex-col gap-6 font-bold text-2xl">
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

<nav class="bg-dark-grey hidden lg:block">
	<div class="@container w-90vw flex mx-auto py-6 justify-between">
		<div>
			<enhanced:img
				src="$lib/assets/Ark-Animal-Hospital-logo.webp"
				alt="Image of a company logo"
				class="h-12 w-12 rounded-full mb-1.5"
			/>
			<p class="text-[0.65rem] text-white">INDEPENDENTLY OWNED AND OPERATED</p>
		</div>

		<div class="text-white flex gap-6 font-bold items-center">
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
	.navbar_mobile_dropdown_show {
		position: fixed;
		height: 100%;
		width: 100%;
		background-color: #2d2d2d;
		transition: all 0.4s ease-in-out;
		padding: 9rem 2rem;
		z-index: 1;
		top: 0;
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
</style>
