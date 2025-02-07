<script>
	let { modalAllisonActive, toggleAllisonModal } = $props();
</script>

<div
	class={modalAllisonActive
		? 'h-full w-full flex fixed left-0 top-0 justify-center items-center'
		: 'hidden'}
>
	<div class="flex flex-col h-[70%] w-[85%] bg-white rounded-4xl p-12 relative">
		<button onclick={toggleAllisonModal} aria-label="Close modal">
			<div class="absolute top-8 right-5">
				<div class="h-2px w-24px bg-black rotate-45"></div>
				<div class="h-2px w-24px bg-black -rotate-45 translate-y-[-2px]"></div>
			</div>
		</button>
		<div class="flex items-center">
			<enhanced:img
				src="$lib/assets/Allison-Ark-photo.webp"
				alt="A portrait of a woman smiling"
				class="rounded-full h-[7.5rem] w-[7.5rem] mb-6 object-cover mr-4"
			/>
			<h3 class="text-2xl">Allison</h3>
		</div>
		<p class="text-[0.8rem] leading-6 overflow-auto">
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
