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

<main class="new_client_container">
	<div class="@container w-90vw mx-auto pt-4 pb-8">
		<div>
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
		</div>

		<div class="new_client_heading_text">
			<h1 class="text-[2rem] text-center font-bold leading-9">Welcome to Ark Animal Hospital</h1>
		</div>

		{#if form?.success}
			<p class="my-8 text-2xl text-green-500 font-bold text-center">{form.success}</p>
		{/if}

		{#if form?.message}
			<p class="my-8 text-2xl text-red-500 font-bold text-center">{form.message}</p>
		{/if}

		<div class="new_client_form_container">
			<h2 class="font-bold my-12 text-2xl">Client Information</h2>

			<form class="new_client_form" method="POST" use:enhance>
				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<div class="flex items-center">
						<label class="leading-5" for="first_ame">First Name</label>
						<input
							type="text"
							id="first_name"
							name="first_name"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="middle_initial">M.I.</label>
						<input
							type="text"
							id="middle_initial"
							name="middle_initial"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="last_name">last Name</label>
						<input
							type="text"
							id="last_name"
							name="last_name"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>
				</div>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<div class="flex items-center">
						<label class="new_client_label" for="spouse_first_name">Spouse's Name</label>
						<input
							type="text"
							id="spouse_first_name"
							name="spouse_first_name"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="spouse_middle_initial">M.I.</label>
						<input
							type="text"
							id="spouse_middle_initial"
							name="spouse_middle_initial"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="spouse_last_name">last Name</label>
						<input
							type="text"
							id="spouse_last_name"
							name="spouse_last_name"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>
				</div>

				<div class="flex flex-col mb-16 lg:flex-row">
					<label class="new_client_label" for="physical_address">Physical Address</label>
					<input
						type="text"
						id="physical_address"
						name="physical_address"
						required
						class="w-full border-b-[1px] border-b-black outline-none"
					/>
				</div>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<div class="flex items-center">
						<label class="new_client_label" for="city">City</label>
						<input
							type="text"
							id="city"
							name="city"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="state">State</label>
						<input
							type="text"
							id="state"
							name="state"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="zip">Zip</label>
						<input
							type="text"
							id="zip"
							name="zip"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>
				</div>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row lg:items-center">
					<h3 class="font-bold lg:text-lg">
						Is your Mailing address the same as your Physical address?
					</h3>

					<div class="new_client_radio_container lg:flex lg:gap-4">
						<div class="new_client_input_radio lg:flex lg:flex-col">
							<label class="new_client_label_radio" for="mailing_address_yes">Yes</label>
							<input type="radio" id="mailing_address_yes" name="yes-no" value="Yes" />
						</div>

						<div class="new_client_input_radio lg:flex lg:flex-col">
							<label class="new_client_label_radio" for="mailing_address_no">No</label>
							<input type="radio" id="mailing_address_no" name="yes-no" value="No" />
						</div>
					</div>
				</div>

				<h3 class="font-bold mb-4 lg:text-lg">If No, please list mailing address below</h3>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<div class="flex items-center">
						<label class="new_client_label" for="mailing_address-2">Mailing Address</label>
						<input
							type="text"
							id="mailing_address-2"
							name="mailing_address-2"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="city-2">City</label>
						<input
							type="text"
							id="city-2"
							name="city-2"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="state-2">State</label>
						<input
							type="text"
							id="state-2"
							name="state-2"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="zip-2">Zip</label>
						<input
							type="text"
							id="zip-2"
							name="zip-2"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>
				</div>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<div class="flex items-center">
						<label class="new_client_label" for="phone">Phone</label>
						<input
							type="text"
							id="phone"
							name="phone"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="cell">Cell</label>
						<input
							type="text"
							id="cell"
							name="cell"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="spouse_phone">Spouses Phone</label>
						<input
							type="text"
							id="spouse_phone"
							name="spouse_phone"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>
				</div>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<div class="flex items-center">
						<label class="new_client_label" for="email">Email</label>
						<input
							type="text"
							id="email"
							name="email"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="employment">Place of Employment</label>
						<input
							type="text"
							id="employment"
							name="employment"
							required
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>

					<div class="flex items-center">
						<label class="new_client_label" for="phone-2">Phone</label>
						<input
							type="text"
							id="phone-2"
							name="phone-2"
							class="w-full border-b-[1px] border-b-black outline-none"
						/>
					</div>
				</div>

				<div class="flex flex-col gap-4 mb-16 lg:flex-row">
					<label for="referral">How did you hear about us?</label>
					<input
						type="text"
						id="referral"
						name="referral"
						class="w-full border-b-[1px] border-b-black outline-none"
					/>
				</div>

				<h2 class="font-bold my-12 text-2xl">Pet Information</h2>
				<div class="mb-16 lg:mb-24">
					<div class="flex flex-col gap-4 mb-4 lg:flex-row">
						<div class="flex items-center">
							<label class="new_client_label" for="pet_name">Name</label>
							<input
								type="text"
								id="pet_name"
								name="pet_name"
								required
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_age">Birthday/Age</label>
							<input
								type="text"
								id="pet_age"
								name="pet_age"
								required
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="species">Species</label>
							<input
								type="text"
								id="species"
								name="species"
								required
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="breed">Breed</label>
							<input
								type="text"
								id="breed"
								name="breed"
								required
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_color">Color</label>
							<input
								type="text"
								id="pet_color"
								name="pet_color"
								required
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>
					</div>

					<h3 class="text-[1.15rem] font-bold my-4">Sex:</h3>
					<div class="animal-sex-container">
						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="male">Male</label>
							<input type="radio" id="male" name="male-female" value="Male" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="female">Female</label>
							<input type="radio" id="female" name="male-female" value="Female" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="spayed">Spayed</label>
							<input type="radio" id="spayed" name="spayed-neutered" value="Spayed" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="neutered">Neutered</label>
							<input type="radio" id="neutered" name="spayed-neutered" value="Neutered" />
						</div>
					</div>
				</div>

				<div class="mb-16 lg:mb-24">
					<div class="flex flex-col gap-4 mb-4 lg:flex-row">
						<div class="flex items-center">
							<label class="new_client_label" for="pet_name2">Name</label>
							<input
								type="text"
								id="pet_name2"
								name="pet_name2"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_age2">Birthday/Age</label>
							<input
								type="text"
								id="pet_age2"
								name="pet_age2"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="species2">Species</label>
							<input
								type="text"
								id="species2"
								name="species2"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="breed2">Breed</label>
							<input
								type="text"
								id="breed2"
								name="breed2"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_color2">Color</label>
							<input
								type="text"
								id="pet_color2"
								name="pet_color2"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>
					</div>

					<h3 class="text-[1.15rem] font-bold my-4">Sex:</h3>
					<div class="animal-sex-container">
						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="male2">Male</label>
							<input type="radio" id="male2" name="male-female2" value="Male" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="female2">Female</label>
							<input type="radio" id="female2" name="male-female2" value="Female" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="spayed2">Spayed</label>
							<input type="radio" id="spayed2" name="spayed-neutered2" value="Spayed" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="neutered2">Neutered</label>
							<input type="radio" id="neutered2" name="spayed-neutered2" value="Neutered" />
						</div>
					</div>
				</div>

				<div class="mb-16 lg:mb-24">
					<div class="flex flex-col gap-4 mb-4 lg:flex-row">
						<div class="flex items-center">
							<label class="new_client_label" for="pet_name3">Name</label>
							<input
								type="text"
								id="pet_name3"
								name="pet_name3"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_age3">Birthday/Age</label>
							<input
								type="text"
								id="pet_age3"
								name="pet_age3"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="species3">Species</label>
							<input
								type="text"
								id="species3"
								name="species3"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="breed3">Breed</label>
							<input
								type="text"
								id="breed3"
								name="breed3"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_color3">Color</label>
							<input
								type="text"
								id="pet_color3"
								name="pet_color3"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>
					</div>

					<h3 class="text-[1.15rem] font-bold my-4">Sex:</h3>
					<div class="animal-sex-container">
						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="male3">Male</label>
							<input type="radio" id="male3" name="male-female3" value="Male" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="female3">Female</label>
							<input type="radio" id="female3" name="male-female3" value="Female" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="spayed3">Spayed</label>
							<input type="radio" id="spayed3" name="spayed-neutered3" value="Spayed" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="neutered3">Neutered</label>
							<input type="radio" id="neutered3" name="spayed-neutered3" value="Neutered" />
						</div>
					</div>
				</div>

				<div class="mb-16 lg:mb-16">
					<div class="flex flex-col gap-4 mb-4 lg:flex-row">
						<div class="flex items-center">
							<label class="new_client_label" for="pet_name4">Name</label>
							<input
								type="text"
								id="pet_name4"
								name="pet_name4"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_age4">Birthday/Age</label>
							<input
								type="text"
								id="pet_age4"
								name="pet_age4"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="species4">Species</label>
							<input
								type="text"
								id="species4"
								name="species4"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="breed4">Breed</label>
							<input
								type="text"
								id="breed4"
								name="breed4"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>

						<div class="flex items-center">
							<label class="new_client_label" for="pet_color4">Color</label>
							<input
								type="text"
								id="pet_color4"
								name="pet_color4"
								class="w-full border-b-[1px] border-b-black outline-none"
							/>
						</div>
					</div>

					<h3 class="text-[1.15rem] font-bold my-4">Sex:</h3>
					<div class="animal-sex-container">
						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="male4">Male</label>
							<input type="radio" id="male4" name="male-female4" value="Male" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="female4">Female</label>
							<input type="radio" id="female4" name="male-female4" value="Female" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="spayed4">Spayed</label>
							<input type="radio" id="spayed4" name="spayed-neutered4" value="Spayed" />
						</div>

						<div class="new_client_pet_input">
							<label class="new_client_label-sex-radio" for="neutered4">Neutered</label>
							<input type="radio" id="neutered4" name="spayed-neutered4" value="Neutered" />
						</div>
					</div>
				</div>

				<h3 class="font-bold my-4 text-xl">Payment Agreement:</h3>
				<p class="new_client_payment">
					Payment is expected at time of services. For your convenience, we accept MasterCard, Visa,
					American Express, Discover, Cash or Check. We also accept CareCredit and Scratch Pay as a
					form of payment. In the event I, the owner, fail to pay for services rendered, I, the
					owner, agree to set up a monthly payment plan that is subjected to a monthly financing
					charger of 1.5% (18% APR) added onto the past due amount. If no payments have been made in
					within 120 days of services or last payment, your information will be sent to a collection
					agency or small claims court. I, the owner, hereby understand that by signing this legal
					document, my information may be used to collect upon a future balance owned to Ark Animal
					Hospital.
				</p>

				{#if recaptchaLoaded}
					<div class="g-recaptcha checkbox" data-sitekey={data.GOOGLE_SITE_KEY}></div>
				{/if}

				<button type="submit" class="bg-button-bg text-white text-xs py-3 px-4 rounded-lg mt-8"
					>Submit</button
				>
			</form>
		</div>
	</div>
</main>

<style>
	a {
		cursor: auto;
	}

	.new_client_label {
			margin-right: 0.5rem;
	}

	.checkbox {
		margin-top: 1rem;
	}

	.svg-icon {
		cursor: pointer;
		height: 4rem;
		width: 4rem;
		margin-left: -12px;
	}

	.animal-sex-container {
			display: flex;
			gap: 1.5rem;
	}
</style>