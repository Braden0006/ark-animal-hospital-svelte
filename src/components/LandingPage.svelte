<main class="landing-page-container">
	<section class="content-container">
		<div>
			<h1 class="title">
				<span>Veterinary</span><br /> Hospital in Wyoming
			</h1>
			<p class="para">
				For over thirty years Ark Animal Hospital, under Dr. James Thies, has provided quality
				medicine and compassionate care for our community. Now Dr. Scott Thorne, obtaining ownership
				in 2022, brings over twenty years of experience to the hospital. Dr. Thorne and his staff
				continue to provide a high level of compassionate care for our community.
			</p>
			<br />
			<p class="para">
				We offer a wide range of services for canine and feline patients including routine vaccines,
				surgeries, dentals, critical care, and emergency services.
			</p>
			<div class="button-container mt-4 flex gap-2 mb-12">
				<a href="https://petportal.vet/arkanimalhospitalcasper" target="_blank">
					<button class="button"> Existing Client </button>
				</a>
				<a href="#new-client"> <button class="button">New Client</button></a>
			</div>
		</div>

		<enhanced:img
			src="$lib/assets/landing-page-pic.webp"
			alt="Laning page image of the front of a business building"
			class="image"
		/>
	</section>
</main>

<style>
	.content-container {
		width: 90vw;
		margin-right: auto;
		margin-left: auto;
		padding: 3rem 0;
	}

	.title {
		font-size: 2.25rem;
		font-weight: bold;
		margin-bottom: 1.5rem;
	}

	.para {
		line-height: 1.5rem;
	}

	.button-container {
		margin-top: 1rem;
		display: flex;
		gap: 0.5rem;
		margin-bottom: 3rem;
	}

	.button {
		background-color: #008080;
		color: white;
		font-size: 0.75rem;
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		cursor: pointer;
	}

	.image {
		border-radius: 1.5rem;
	}

	@media (width >= 64rem) {
		.landing-page-container {
			display: flex;
			align-items: center;
			height: 90dvh;
		}

		.content-container {
			display: flex;
			gap: 4rem;
		}

		.title {
			font-size: 2.5rem;
			line-height: 3rem;
		}

		.para {
			line-height: 1.75rem;
		}

		.button {
			font-size: 0.8rem;
		}
	}
</style>
