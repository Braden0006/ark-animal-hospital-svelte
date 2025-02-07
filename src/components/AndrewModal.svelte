<script>
	let { modalAndrewActive, toggleAndrewModal } = $props();
</script>

<div
	class={modalAndrewActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={toggleAndrewModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/andrew-ark-pic.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Andrew</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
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
