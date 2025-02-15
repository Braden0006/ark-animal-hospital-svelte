<section class="about-container" id="about">
	<div class="content-container">
		<enhanced:img
			src="$lib/assets/ark-about-page.webp"
			alt="The front of the outside of a business building"
			class="image"
		/>

		<div class="text-container">
			<h2 class="title">About us</h2>
			<p class="para">
				At Ark Animal Hospital we work to provide compassionate, high quality veterinary medicine
				for our community. We recognize that animals are a gift from the Creator, and He has
				designated us to care for the animals. Understanding this role, we appreciate the importance
				of animals in our lives, we will strive to develop a partnership with the family, the pet
				and the veterinary staff to honor our role in providing veterinary care.
			</p>
		</div>
	</div>
</section>

<style>
	.content-container {
		width: 90vw;
		margin-left: auto;
		margin-right: auto;
		padding: 3rem 0;
	}

	.image {
		border-radius: 3rem;
		margin-bottom: 1.5rem;
	}

	.title {
		font-size: 2rem;
		margin-bottom: 1rem;
		font-weight: bold;
	}

	.para {
		line-height: 2rem;
	}

	@media (width >= 64rem) {
		.about-container {
			display: flex;
			align-items: center;
			height: 100dvh;
		}

		.content-container {
			display: flex;
			gap: 4rem;
		}

		.text-container {
			display: flex;
			flex-direction: column;
			justify-content: center;
		}
	}
</style>