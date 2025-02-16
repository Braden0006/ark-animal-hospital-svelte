<script lang="ts">
	import AndrewModal from './AndrewModal.svelte';
	import SamModal from './SamModal.svelte';
	import SammieModal from './SammieModal.svelte';
	import AllisonModal from './AllisonModal.svelte';
	import RachaelModal from './RachaelModal.svelte';
	import PrestonModal from './PrestonModal.svelte';
	import ChristineModal from './ChristineModal.svelte';

	let modalSammieActive: boolean = false;
	let modalSamActive: boolean = false;
	let modalAndrewActive: boolean = false;
	let modalAllisonActive: boolean = false;
	let modalRachaelActive: boolean = false;
	let modalPrestonActive: boolean = false;
	let modalChristineActive: boolean = false;

	function toggleSammieModal() {
		modalSammieActive = !modalSammieActive;
	}

	function toggleSamModal() {
		modalSamActive = !modalSamActive;
	}

	function toggleAndrewModal() {
		modalAndrewActive = !modalAndrewActive;
	}

	function toggleAllisonModal() {
		modalAllisonActive = !modalAllisonActive;
	}

	function toggleRachaelModal() {
		modalRachaelActive = !modalRachaelActive;
	}

	function togglePrestonModal() {
		modalPrestonActive = !modalPrestonActive;
	}

	function toggleChristineModal() {
		modalChristineActive = !modalChristineActive;
	}
</script>

<section class="section-container">
	<div class="content-container">
		<h2 class="title">Our Team</h2>

		<div
			class={modalSammieActive ||
			modalSamActive ||
			modalAndrewActive ||
			modalAllisonActive ||
			modalPrestonActive ||
			modalRachaelActive ||
			modalChristineActive
				? 'modal-background show'
				: 'modal-background'}
		></div>

		<div class="modal-container">
			<div class="modal-container-top-row">
				<div class="modal">
					<button on:click={toggleSammieModal} aria-label="Open sammies' modal">
						<enhanced:img
							src="$lib/assets/sammie-ark-pic.webp"
							alt="Portrait photo of a woman smiling"
							class="modal-image"
						/>
					</button>
					<h3 class="modal-title">Sammie</h3>
					<p class="modal-description">Custodian and cheer bringer</p>
				</div>
				<SammieModal {modalSammieActive} {toggleSammieModal} />

				<div class="modal">
					<button on:click={toggleSamModal} aria-label="Open sams' modal">
						<enhanced:img
							src="$lib/assets/sam-ark-pic.webp"
							alt="Portrait photo of a woman smiling with a dog"
							class="modal-image"
						/>
					</button>
					<h3 class="modal-title">Sam</h3>
					<p class="modal-description">Veterinary Assistant</p>
				</div>
				<SamModal {modalSamActive} {toggleSamModal} />

				<div class="modal">
					<button on:click={toggleAndrewModal} aria-label="Open andrews' modal">
						<enhanced:img
							src="$lib/assets/andrew-ark-pic.webp"
							alt="Portrait photo of a woman smiling"
							class="modal-image"
						/>
					</button>
					<h3 class="modal-title">Andrew</h3>
					<p class="modal-description">Hospital Manager / Head Veterinary Technician</p>
				</div>
				<AndrewModal {modalAndrewActive} {toggleAndrewModal} />

				<div class="modal">
					<button on:click={toggleAllisonModal} aria-label="Open allisons' modal">
						<enhanced:img
							src="$lib/assets/Allison-Ark-photo.webp"
							alt="Portrait photo of a woman smiling"
							class="modal-image"
						/>
					</button>
					<h3 class="modal-title">Allison</h3>
					<p class="modal-description">Receptionist and Veterinary Assistant</p>
				</div>
				<AllisonModal {modalAllisonActive} {toggleAllisonModal} />
			</div>

			<div class="modal-container-bottom-row">
				<div class="modal">
					<button on:click={toggleRachaelModal} aria-label="Open Rachaels' modal">
						<enhanced:img
							src="$lib/assets/rachael-ark-pic-2.webp"
							alt="Portrait photo of a woman smiling"
							class="modal-image"
						/>
					</button>
					<h3 class="modal-title">Rachael</h3>
					<p class="modal-description">Receptionist and Veterinary Assistant</p>
				</div>
				<RachaelModal {modalRachaelActive} {toggleRachaelModal} />

				<div class="modal">
					<button on:click={togglePrestonModal} aria-label="Open prestons' modal">
						<enhanced:img
							src="$lib/assets/preston-ark-pic-2.webp"
							alt="Portrait photo of a woman smiling"
							class="modal-image h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="modal-title">Preston</h3>
					<p class="modal-description">Veterinary Assistant</p>
				</div>
				<PrestonModal {modalPrestonActive} {togglePrestonModal} />

				<div class="modal">
					<button on:click={toggleChristineModal} aria-label="Open christines' modal">
						<enhanced:img
							src="$lib/assets/christine-ark-pic.webp"
							alt="Portrait photo of a woman smiling"
							class="modal-image"
						/>
					</button>
					<h3 class="modal-title">Christine</h3>
					<p class="modal-description">Business Manager and Co-Owner</p>
				</div>
				<ChristineModal {modalChristineActive} {toggleChristineModal} />
			</div>
		</div>
	</div>
</section>

<style>
	.content-container {
		width: 90vw;
		margin-right: auto;
		margin-left: auto;
		padding: 3rem 0;
	}

	.title {
		font-size: 2rem;
		font-weight: bold;
		margin-bottom: 2rem;
	}

	.modal-background {
		height: 100dvh;
		width: 100dvw;
		background-color: #2d2d2d;
		opacity: 0.75;
		position: fixed;
		top: 0;
		left: 0;
		display: none;
	}

	.show {
		display: block;
	}

	.modal-container {
		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	.modal-container-top-row {
		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	.modal-container-bottom-row {
		display: flex;
		flex-direction: column;
		gap: 3rem;
	}

	.modal {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.modal-image {
		width: 9rem;
		height: 9rem;
		object-fit: cover;
		border-radius: 100%;
		cursor: pointer;
	}

	.modal-title {
		font-size: 1.5rem;
		font-weight: bold;
		margin-top: 0.75rem;
	}

	.modal-description {
		font-size: 0.8rem;
		margin-top: 0.25rem;
		text-align: center;
	}

	@media (width >= 64rem) {
		.section-container {
			display: flex;
			align-items: center;
			height: 100dvh;
		}

		.modal-container {
			gap: 5rem;
		}

		.modal-container-top-row {
			flex-direction: row;
		}

		.modal-container-bottom-row {
			flex-direction: row;
			justify-content: center;
			gap: 4rem;
		}

		.modal {
			width: 20%;
		}
	}
</style>