<script>
	let { modalAllisonActive, toggleAllisonModal } = $props();
</script>

<div class={modalAllisonActive ? 'modal-container show-modal' : 'modal-container'}>
	<div class="content-container">
		<button onclick={toggleAllisonModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/Allison-Ark-photo.webp"
				alt="A portrait of a woman smiling"
				class="image"
			/>
			<h3 class="title">Allison</h3>
		</div>
		<p class="description">
			Allison joined our team due to her love of animals with an educational goal of becoming a
			veterinary technician and working with exotic animals. Prior to joining our team, Allison
			participated in the Climb Wyoming program for medical office career training to make a better
			life for her and her son. During the program, her focus was to earn a job in veterinary
			medicine because of her deep love of animals. Allison enjoys veterinary medicine because it is
			rewarding to help sick animals and watch them recover and thrive under your care. Allison
			likes that every day spent at work is different with new cases and challenges. Allison has
			lived in Casper since 2003 and loves spending time with her son outdoors whether it be
			swimming at the lake or playing together in parks.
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
