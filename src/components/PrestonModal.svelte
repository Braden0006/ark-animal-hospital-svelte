<script>
	let { modalPrestonActive, togglePrestonModal } = $props();
</script>

<div
	class={modalPrestonActive
		? 'modal-container show-modal'
		: 'modal-container'}
>
	<div class="content-container">
		<button onclick={togglePrestonModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/preston-ark-pic-2.webp"
				alt="A portrait of a man smiling"
				class="image"
			/>
			<h3 class="title">Preston</h3>
		</div>
		<p class="description">
			Preston is a Casper native who attended Natrona County High School and currently attends
			Casper College with the educational goal of becoming a veterinarian. Preston loves helping
			animals and seeing them get better. When Preston isn’t working or studying, he loves spending
			time in the mountains, hunting, hanging out with friends and family, and watching football.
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
