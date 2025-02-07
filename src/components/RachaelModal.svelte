<script>
	let { modalRachaelActive, toggleRachaelModal } = $props();
</script>

<div
	class={modalRachaelActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={toggleRachaelModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/rachael-ark-pic-2.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Rachael</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
			Rachael joined our team recently because of her deep love of her own pets and her belief that
			pets are such a large part of our world and deserve to be healthy and happy. Rachael loves her
			work at Ark Animal Hospital because caring for pets brings so much meaning to her life.
			Rachael is a Wyoming native who attended Natrona County High School and loves Wyoming for its
			beautiful mountains and lakes. In her free time, Rachael loves reading, swimming, camping,
			hiking, and spending time with her family and friends.
		</p>
	</div>
</div>
