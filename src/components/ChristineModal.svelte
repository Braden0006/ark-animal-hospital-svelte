<script>
	let { modalChristineActive, toggleChristineModal } = $props();
</script>

<div
	class={modalChristineActive
		? 'modal-container show-modal'
		: 'modal-container'}
>
	<div class="content-container">
		<button onclick={toggleChristineModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/christine-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="image"
			/>
			<h3 class="title">Christine</h3>
		</div>
		<p class="description">
			Christine’s love of animals was fostered from a young age, growing up on a ranch in Wyoming
			she “raised” multiple batches of kittens and stepped in for their mamas with around the clock
			bottle feedings when needed. When the opportunity came to purchase Ark Animal Hospital with
			her husband to help him realize his life-long goal of owning and running a veterinary
			hospital, she jumped at the chance to serve the community of Casper and its beloved pets.
			Christine is growing in her role of business manager as she is a physical therapist by
			educational training but enjoys the day-to-day challenges of business management. Christine
			loves spending time with her family, watching her girls grow up and become who God created
			them to be is the biggest blessing of her life. Christine also loves spending time with her
			cats Mitty, Jack, and Hobbes who bring a continual source of joy and entertainment to the
			lives of the Thorne Family.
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
