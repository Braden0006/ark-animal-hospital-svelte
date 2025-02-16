<script>
	export let form;
	export let data;

	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';

	let recaptchaLoaded = false;

  	onMount(() => {
		// Load reCAPTCHA script
		const script = document.createElement('script');
		script.src = 'https://www.google.com/recaptcha/api.js';
		script.async = true;
		script.defer = true;
		
		script.onload = () => {
		recaptchaLoaded = true;
		};
		
		document.head.appendChild(script);
	});
</script>

<main>
	<div class="@container w-90vw mx-auto pt-4 pb-8">
		<a href="/" aria-label="Go back to home page">
			<svg
				class="svg-icon"
				aria-hidden="true"
				width="85"
				height="73"
				viewBox="0 0 103 91"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<g opacity="0.6">
					<path
						d="M21.4585 45.5H81.5418M21.4585 45.5L38.6252 30.3333M21.4585 45.5L38.6252 60.6666"
						stroke="black"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</g>
			</svg>
		</a>

		{#if form?.success}
			<p class="my-8 text-2xl text-green-500 font-bold text-center">{form.success}</p>
		{/if}
		{#if form?.message}
			<p class="my-8 text-2xl text-red-500 font-bold text-center">{form.message}</p>
		{/if}

		<div class="lg:flex lg:flex-row-reverse">
			<div class="w-[100%]">
				<iframe
					src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11708.156567105296!2d-106.3807506!3d42.8086589!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8760a4efde9b9ee1%3A0x5c643097cdb7da3a!2sArk%20Animal%20Hospital!5e0!3m2!1sen!2sus!4v1732300395834!5m2!1sen!2sus"
					width="600"
					height="450"
					style="border:0;"
					loading="lazy"
					referrerpolicy="no-referrer-when-downgrade"
					class="w-full lg:h-full"
					title="Google map of Ark Animal Hospital"
				></iframe>
			</div>
			<div class="mt-16 bg-[#dee0e3] p-8 lg:mt-0 lg:w-full">
				<h2 class="text-2xl mb-12">Contact Us</h2>

				<form class="flex flex-col items-baseline" id="contact-form" method="POST" use:enhance>
					<label for="name" class="mb-[0.25rem]"> Name </label>
					<input
						name="name"
						id="name"
						placeholder="Your name"
						class="border-none outline-none w-full p-[0.75rem] bg-white rounded-sm mb-6"
					/>

					<label for="subject" class="mb-[0.25rem]"> Subject </label>
					<input
						name="subject"
						id="subject"
						placeholder="Your subject"
						class="border-none outline-none w-full p-[0.75rem] bg-white rounded-sm mb-6"
					/>

					<label for="email" class="mb-[0.25rem]"> Email </label>
					<input
						name="email"
						id="email"
						placeholder="Your Email"
						class="border-none outline-none w-full p-[0.75rem] bg-white rounded-sm mb-6"
					/>

					<label for="body" class="mb-[0.25rem]"> Message </label>
					<textarea
						name="body"
						id="body"
						placeholder="Message"
						class="border-none outline-none w-full p-[0.75rem] bg-white rounded-sm mb-6 h-48"
					></textarea>

					{#if recaptchaLoaded}
						<div class="g-recaptcha checkbox" data-sitekey={data.GOOGLE_SITE_KEY}></div>
					{/if}

					<button type="submit" class="bg-button-bg text-white text-xs py-3 px-4 rounded-lg"
						>Submit</button
					>
				</form>
			</div>
		</div>
	</div>
	<div
		class="@container w-90vw mx-auto pt-4 pb-8 grid grid-cols-2 gap-12 lg:flex lg:justify-around"
	>
		<div class="flex flex-col items-center">
			<svg
				class="h-12 w-12"
				width="800px"
				height="800px"
				viewBox="-2.96 -2.96 14.39 14.39"
				id="svg8"
				version="1.1"
				xmlns="http://www.w3.org/2000/svg"
				fill="#000000"
			>
				<g id="SVGRepo_bgCarrier" stroke-width="0">
					<rect x="-2.96" y="-2.96" width="14.39" height="14.39" rx="7.195" fill="#008080" />
				</g>

				<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" />

				<g id="SVGRepo_iconCarrier">
					<defs id="defs2" />
					<g id="layer1" transform="translate(0,-288.53332)">
						<path
							d="m 15.996094,0.99609375 c -6.0632836,0 -10.9980445,4.93673065 -10.9980471,11.00000025 -3.8e-6,10.668737 10.3789061,18.779297 10.3789061,18.779297 0.364612,0.290384 0.881482,0.290384 1.246094,0 0,0 10.380882,-8.11056 10.380859,-18.779297 C 27.003893,5.9328244 22.059377,0.99609375 15.996094,0.99609375 Z m 0,6.00195315 c 2.749573,0 5.00585,2.2484784 5.005859,4.9980471 C 21.001971,14.7457 18.745685,17 15.996094,17 c -2.749591,0 -4.998064,-2.2543 -4.998047,-5.003906 9e-6,-2.7495687 2.248474,-4.9980471 4.998047,-4.9980471 z"
							id="path929"
							style="color:#ffffff;font-style:normal;font-variant:normal;font-weight:normal;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:#ffffff;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:nonzero;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:#ffffff;solid-opacity:1;vector-effect:none;fill:#ffffff;fill-opacity:1;fill-rule:nonzero;stroke:none;stroke-width:1.99999988;stroke-linecap:round;stroke-linejoin:round;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;paint-order:stroke fill markers;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto;enable-background:accumulate"
							transform="matrix(0.26458333,0,0,0.26458333,0,288.53332)"
						/>
					</g>
				</g>
			</svg>
			<h2 class="font-bold">Address</h2>
			<p class="text-[0.9rem]">4171 Swingle Road</p>
			<p class="text-[0.9rem]">Casper, WY 82604</p>
		</div>

		<div class="flex flex-col items-center">
			<svg
				class="h-12 w-12"
				fill="#ffffff"
				width="800px"
				height="800px"
				viewBox="-1152 -1152 4224.00 4224.00"
				xmlns="http://www.w3.org/2000/svg"
				stroke="#ffffff"
			>
				<g id="SVGRepo_bgCarrier" stroke-width="0">
					<rect x="-1152" y="-1152" width="4224.00" height="4224.00" rx="2112" fill="#008080" />
				</g>

				<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" />

				<g id="SVGRepo_iconCarrier">
					<path
						d="M1920 428.266v1189.54l-464.16-580.146-88.203 70.585 468.679 585.904H83.684l468.679-585.904-88.202-70.585L0 1617.805V428.265l959.944 832.441L1920 428.266ZM1919.932 226v52.627l-959.943 832.44L.045 278.628V226h1919.887Z"
						fill-rule="evenodd"
					/>
				</g>
			</svg>
			<h2 class="font-bold">Email</h2>
			<p class="text-[0.9rem]">arkahcasper@gmail.com</p>
		</div>

		<div class="flex flex-col items-center">
			<svg
				class="h-12 w-12"
				width="800px"
				height="800px"
				viewBox="-4.8 -4.8 33.60 33.60"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<g id="SVGRepo_bgCarrier" stroke-width="0">
					<rect x="-4.8" y="-4.8" width="33.60" height="33.60" rx="16.8" fill="#008080" />
				</g>
				<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" />
				<g id="SVGRepo_iconCarrier">
					<path
						d="M10.0376 5.31617L10.6866 6.4791C11.2723 7.52858 11.0372 8.90532 10.1147 9.8278C10.1147 9.8278 10.1147 9.8278 10.1147 9.8278C10.1146 9.82792 8.99588 10.9468 11.0245 12.9755C13.0525 15.0035 14.1714 13.8861 14.1722 13.8853C14.1722 13.8853 14.1722 13.8853 14.1722 13.8853C15.0947 12.9628 16.4714 12.7277 17.5209 13.3134L18.6838 13.9624C20.2686 14.8468 20.4557 17.0692 19.0628 18.4622C18.2258 19.2992 17.2004 19.9505 16.0669 19.9934C14.1588 20.0658 10.9183 19.5829 7.6677 16.3323C4.41713 13.0817 3.93421 9.84122 4.00655 7.93309C4.04952 6.7996 4.7008 5.77423 5.53781 4.93723C6.93076 3.54428 9.15317 3.73144 10.0376 5.31617Z"
						fill="#ffffff"
					/>
				</g>
			</svg>
			<h2 class="font-bold">Phone</h2>
			<p class="text-[0.9rem]">(307)234-1260</p>
		</div>

		<div class="flex flex-col items-center">
			<svg
				class="h-12 w-12"
				width="800px"
				height="800px"
				viewBox="-8.4 -8.4 40.80 40.80"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<g id="SVGRepo_bgCarrier" stroke-width="0">
					<rect x="-8.4" y="-8.4" width="40.80" height="40.80" rx="20.4" fill="#008080" />
				</g>
				<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" />
				<g id="SVGRepo_iconCarrier">
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M16 6H8C5.17157 6 3.75736 6 2.87868 6.87868C2 7.75736 2 9.17157 2 12C2 14.8284 2 16.2426 2.87868 17.1213C3.37323 17.6159 4.03743 17.8321 5.02795 17.9266C4.99998 17.2038 4.99999 15.3522 5 14.5C4.72386 14.5 4.5 14.2761 4.5 14C4.5 13.7239 4.72386 13.5 5 13.5H19C19.2761 13.5 19.5 13.7239 19.5 14C19.5 14.2761 19.2761 14.5003 19 14.5003C19 15.3525 19 17.2039 18.9721 17.9266C19.9626 17.8321 20.6268 17.6159 21.1213 17.1213C22 16.2426 22 14.8284 22 12C22 9.17157 22 7.75736 21.1213 6.87868C20.2426 6 18.8284 6 16 6ZM9 10.75C9.41421 10.75 9.75 10.4142 9.75 10C9.75 9.58579 9.41421 9.25 9 9.25H6C5.58579 9.25 5.25 9.58579 5.25 10C5.25 10.4142 5.58579 10.75 6 10.75H9ZM17 11C17.5523 11 18 10.5523 18 10C18 9.44772 17.5523 9 17 9C16.4477 9 16 9.44772 16 10C16 10.5523 16.4477 11 17 11Z"
						fill="#ffffff"
					/>
					<path
						d="M17.1211 2.87868C16.2424 2 14.8282 2 11.9998 2C9.17134 2 7.75712 2 6.87844 2.87868C6.38608 3.37105 6.16961 4.03157 6.07444 5.01484C6.63368 4.99996 7.25183 4.99998 7.92943 5H16.0706C16.748 4.99998 17.366 4.99996 17.9251 5.01483C17.8299 4.03156 17.6135 3.37105 17.1211 2.87868Z"
						fill="#ffffff"
					/>
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M18 14.5C18 17.3284 18 20.2426 17.1213 21.1213C16.2426 22 14.8284 22 12 22C9.17158 22 7.75736 22 6.87868 21.1213C6 20.2426 6 17.3284 6 14.5H18ZM15.75 16.75C15.75 17.1642 15.4142 17.5 15 17.5H9C8.58579 17.5 8.25 17.1642 8.25 16.75C8.25 16.3358 8.58579 16 9 16H15C15.4142 16 15.75 16.3358 15.75 16.75ZM13.75 19.75C13.75 20.1642 13.4142 20.5 13 20.5H9C8.58579 20.5 8.25 20.1642 8.25 19.75C8.25 19.3358 8.58579 19 9 19H13C13.4142 19 13.75 19.3358 13.75 19.75Z"
						fill="#ffffff"
					/>
				</g>
			</svg>
			<h2 class="font-bold">Fax</h2>
			<p class="text-[0.9rem]">(307)337-1159</p>
		</div>
	</div>
</main>

<style>
	a {
		cursor: auto;
	}

	.checkbox {
		margin-bottom: 1rem;
	}

	.svg-icon {
		cursor: pointer;
		height: 4rem;
		width: 4rem;
		margin-left: -12px;
	}
</style>