<script lang="ts">
	let menuActive: boolean = false;

	function toggleMenu() {
		menuActive = !menuActive;
	}
</script>

<nav class="bg-dark-grey">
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
			on:click={toggleMenu}
			class="flex flex-col justify-center gap-[0.4rem] z-10"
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
		class={menuActive
			? 'fixed h-full w-full bg-dark-grey transition-all duration-[0.4s] ease-in-out top-0 py-24 px-8'
			: 'fixed h-full w-full bg-dark-grey transition-all duration-[0.4s] ease-in-out top-[-100%]'}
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
				<a href="https://arkanimalhospital.bluerabbitrx.com/">Blue Rabbit Rx</a>
			</h3>
			<h3 id="contact-link">
				<a href="/contact-us" on:click={toggleMenu}>Contact Us</a>
			</h3>
		</div>
	</div>
</nav>
