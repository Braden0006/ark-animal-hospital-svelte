<script>
	let { modalRachaelActive, toggleRachaelModal } = $props();
</script>

<div
	class={modalRachaelActive
		? 'modal-container show-modal'
		: 'modal-container'}
>
	<div class="content-container">
		<button onclick={toggleRachaelModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/rachael-ark-pic-2.webp"
				alt="A portrait of a woman smiling"
				class="image"
			/>
			<h3 class="title">Rachael</h3>
		</div>
		<p class="description">
			Rachael joined our team recently because of her deep love of her own pets and her belief that
			pets are such a large part of our world and deserve to be healthy and happy. Rachael loves her
			work at Ark Animal Hospital because caring for pets brings so much meaning to her life.
			Rachael is a Wyoming native who attended Natrona County High School and loves Wyoming for its
			beautiful mountains and lakes. In her free time, Rachael loves reading, swimming, camping,
			hiking, and spending time with her family and friends.
		</p>
	</div>
</div>

<style>
	.modal-container {
		position: fixed;
		width: 100dvw;
		height: 100dvh;
		display: flex;
		justify-content: center;
		align-items: center;
		display: none;
		top: 0;
		right: 0;
	}

	.show-modal {
		display: flex;
	}

	.content-container {
		display: flex;
		flex-direction: column;
		height: 70%;
		width: 85%;
		background-color: white;
		border-radius: 2rem;
		padding: 3rem;
		position: relative;
	}

	.button-container {
		position: absolute;
		top: 2rem;
		right: 1.25rem;
		cursor: pointer;
	}

	.bar1 {
		height: 2px;
		width: 24px;
		background-color: black;
		rotate: 45deg;
		transform: translateY(2px);
	}

	.bar2 {
		height: 2px;
		width: 24px;
		background-color: black;
		rotate: -45deg;
		transform: translateY(-2px);
	}

	.image-container {
		display: flex;
		align-items: center;
	}

	.image {
		border-radius: 10rem;
		height: 7.5rem;
		width: 7.5rem;
		margin-bottom: 1.5rem;
		object-fit: cover;
		margin-right: 1rem;
	}

	.title {
		font-size: 1.5rem;
	}

	.description {
		font-size: 0.8rem;
		line-height: 1.5rem;
		overflow: auto;
	}

	@media (width >= 64rem) {
		.description {
			font-size: 1rem;
			line-height: 1.75rem;
		}

		.content-container {
			width: 70%;
		}
	}
</style>
