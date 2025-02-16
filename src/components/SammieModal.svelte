<script>
	let { modalSammieActive, toggleSammieModal } = $props();
</script>

<div
	class={modalSammieActive
		? 'modal-container show-modal'
		: 'modal-container'}
>
	<div class="content-container">
		<button onclick={toggleSammieModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/sammie-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="image"
			/>
			<h3 class="title">Sammie</h3>
		</div>
		<p class="description">
			Sammie is the longest standing employee of Ark Animal Hospital, with 14 years of service to
			our hospital. Sammie brings joy wherever she goes and helps to keep Ark Animal Hospital in tip
			top shape with her exceptional cleaning skills. Sammie loves her role at Ark Animal Hospital
			because it allows her to love animals and fulfill her goal of being kind to others in all
			circumstances. Sammie is a Wyoming native and loves everything about Casper! You might catch
			her out pursuing her hobbies of playing basketball, downhill skiing, attending concerts,
			painting, and loving others!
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
