<script>
	let { modalSamActive, toggleSamModal } = $props();
</script>

<div
	class={modalSamActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={toggleSamModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/sam-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Sam</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
			Sam’s love of veterinary medicine stems from her love of helping animals and the rewarding
			feeling she gets by being part of a team that provides this service to our community. Sam has
			lived in Casper for 10 years, attended Kelly Walsh High School. Sam loves Casper for its
			beautiful lakes. In her time away from work, Sam enjoys taking long walks with her boyfriend
			and dogs-Nova, Maelie, and Lila.
		</p>
	</div>
</div>
