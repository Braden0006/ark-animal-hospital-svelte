<script>
	let { modalSammieActive, toggleSammieModal } = $props();
</script>

<div
	class={modalSammieActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={toggleSammieModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/sammie-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Sammie</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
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
