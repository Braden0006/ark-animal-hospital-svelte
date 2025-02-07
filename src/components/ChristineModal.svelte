<script>
	let { modalChristineActive, toggleChristineModal } = $props();
</script>

<div
	class={modalChristineActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={toggleChristineModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/christine-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Christine</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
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
