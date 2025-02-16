<script>
	let { modalSamActive, toggleSamModal } = $props();
</script>

<div
	class={modalSamActive
		? 'modal-container show-modal'
		: 'modal-container'}
>
	<div class="content-container">
		<button onclick={toggleSamModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/sam-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="image"
			/>
			<h3 class="title">Sam</h3>
		</div>
		<p class="description">
			Sam’s love of veterinary medicine stems from her love of helping animals and the rewarding
			feeling she gets by being part of a team that provides this service to our community. Sam has
			lived in Casper for 10 years, attended Kelly Walsh High School. Sam loves Casper for its
			beautiful lakes. In her time away from work, Sam enjoys taking long walks with her boyfriend
			and dogs-Nova, Maelie, and Lila.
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
