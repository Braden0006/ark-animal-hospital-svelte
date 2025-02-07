<script>
	let { modalPrestonActive, togglePrestonModal } = $props();
</script>

<div
	class={modalPrestonActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={togglePrestonModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/preston-ark-pic-2.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Preston</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
			Preston is a Casper native who attended Natrona County High School and currently attends
			Casper College with the educational goal of becoming a veterinarian. Preston loves helping
			animals and seeing them get better. When Preston isn’t working or studying, he loves spending
			time in the mountains, hunting, hanging out with friends and family, and watching football.
		</p>
	</div>
</div>
