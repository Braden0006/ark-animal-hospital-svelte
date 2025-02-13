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

<section class="lg:h-dvh lg:flex lg:items-center">
	<div class="@container w-90vw mx-auto py-12">
		<h2 class="text-[2rem] font-bold mb-8">Our Team</h2>

		<div
			class={modalSammieActive ||
			modalSamActive ||
			modalAndrewActive ||
			modalAllisonActive ||
			modalPrestonActive ||
			modalRachaelActive ||
			modalChristineActive
				? 'h-dvh w-dvw bg-dark-grey fixed opacity-[0.75] left-0 top-0'
				: 'h-dvh w-dvw bg-dark-grey fixed opacity-[0.75] left-0 top-0 hidden'}
		></div>

		<div class="flex flex-col gap-12 lg:gap-20">
			<div class="flex flex-col gap-12 lg:flex-row">
				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={toggleSammieModal} aria-label="Open sammies' modal">
						<enhanced:img
							src="$lib/assets/sammie-ark-pic.webp"
							alt="Portrait photo of a woman smiling"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Sammie</h3>
					<p class="text-[0.8rem] mt-1 text-center">Custodian and cheer bringer</p>
				</div>
				<SammieModal {modalSammieActive} {toggleSammieModal} />

				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={toggleSamModal} aria-label="Open sams' modal">
						<enhanced:img
							src="$lib/assets/sam-ark-pic.webp"
							alt="Portrait photo of a woman smiling with a dog"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Sam</h3>
					<p class="text-[0.8rem] mt-1 text-center">Veterinary Assistant</p>
				</div>
				<SamModal {modalSamActive} {toggleSamModal} />

				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={toggleAndrewModal} aria-label="Open andrews' modal">
						<enhanced:img
							src="$lib/assets/andrew-ark-pic.webp"
							alt="Portrait photo of a woman smiling"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Andrew</h3>
					<p class="text-[0.8rem] mt-1 text-center">
						Hospital Manager / Head Veterinary Technician
					</p>
				</div>
				<AndrewModal {modalAndrewActive} {toggleAndrewModal} />

				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={toggleAllisonModal} aria-label="Open allisons' modal">
						<enhanced:img
							src="$lib/assets/Allison-Ark-photo.webp"
							alt="Portrait photo of a woman smiling"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Allison</h3>
					<p class="text-[0.8rem] mt-1 text-center">Receptionist and Veterinary Assistant</p>
				</div>
				<AllisonModal {modalAllisonActive} {toggleAllisonModal} />
			</div>

			<div class="flex flex-col gap-12 lg:flex-row justify-center lg:gap-16">
				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={toggleRachaelModal} aria-label="Open Rachaels' modal">
						<enhanced:img
							src="$lib/assets/rachael-ark-pic-2.webp"
							alt="Portrait photo of a woman smiling"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Rachael</h3>
					<p class="text-[0.8rem] mt-1 text-center">Receptionist and Veterinary Assistant</p>
				</div>
				<RachaelModal {modalRachaelActive} {toggleRachaelModal} />

				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={togglePrestonModal} aria-label="Open prestons' modal">
						<enhanced:img
							src="$lib/assets/preston-ark-pic-2.webp"
							alt="Portrait photo of a woman smiling"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Preston</h3>
					<p class="text-[0.8rem] mt-1 text-center">Veterinary Assistant</p>
				</div>
				<PrestonModal {modalPrestonActive} {togglePrestonModal} />

				<div class="flex flex-col items-center lg:w-[20%]">
					<button on:click={toggleChristineModal} aria-label="Open christines' modal">
						<enhanced:img
							src="$lib/assets/christine-ark-pic.webp"
							alt="Portrait photo of a woman smiling"
							class="h-36 w-36 object-cover rounded-full"
						/>
					</button>
					<h3 class="text-2xl font-bold mt-3">Christine</h3>
					<p class="text-[0.8rem] mt-1 text-center">Business Manager and Co-Owner</p>
				</div>
				<ChristineModal {modalChristineActive} {toggleChristineModal} />
			</div>
		</div>
	</div>
</section>
