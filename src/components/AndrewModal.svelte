<script>
	let { modalAndrewActive, toggleAndrewModal } = $props();
</script>

<div class={modalAndrewActive ? 'modal-container show-modal' : 'modal-container'}>
	<div class="content-container">
		<button onclick={toggleAndrewModal} aria-label="Close modal">
			<div class="button-container">
				<div class="bar1"></div>
				<div class="bar2"></div>
			</div>
		</button>
		<div class="image-container">
			<enhanced:img
				src="$lib/assets/andrew-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="image"
			/>
			<h3 class="title">Andrew</h3>
		</div>
		<p class="description">
			Andrew has been a Casper native his whole life and graduated from KW and Casper College. He
			went on to study Pre-vet at the University of Wyoming for 2 years. Andrew has been working in
			the veterinary field since he was 18 years old and his love and passion for the field has only
			grown. Starting his career at West Side Animal Hospital under Dr. Justin Johnson, moving to
			other local clinics and spending time in Laramie and Cody Wyoming. Andrew developed his skills
			and passion and later made the decision to attend Penn Foster for his Animal Science degree.
			Andrew has continued to further his education and clinical skills and now brings his
			culmination experiences to Ark Animal Hospital where he aims to bring a higher level of care;
			training new veterinary staff, and exploring new methods for veterinary care. His love for
			veterinary medicine stems from his desire to help animals in need and seeing the joy on
			families’ faces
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
