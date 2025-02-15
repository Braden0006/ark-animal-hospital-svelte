<section class="section-container">
	<div class="content-container">
		<enhanced:img
			src="$lib/assets/new-thorne-pic.webp"
			alt="Portrait photo of a man"
			class="image"
		/>

		<div class="text-container">
			<h2 class="title">Dr. Thorne</h2>
			<p class="sub-title">Veterinary Doctor</p>
			<p class="para">
				Dr. Scott Thorne is a Wyoming native, growing up in Sheridan, Wyoming, graduating high
				school in 1989. He earned an Associate’s Degree in Welding from Sheridan College and worked
				various welding jobs for several years. Dr. Thorne went back to school earning a Bachelor of
				Science Degree in Zoology & Physiology at the University of Wyoming, graduating in 1997. He
				and his wife, Christine, then moved to Grand Forks, North Dakota where Christine earned a
				Master’s Degree in Physical Therapy. During those three years, Dr. Thorne worked as a welder
				and enrolled at the University of North Dakota completing additional coursework necessary to
				apply to veterinary medicine school. Dr. Thorne was accepted to Colorado State University in
				2000, earning his Doctor of Veterinary Medicine from the College of Veterinary Medicine and
				Biomedical Sciences at Colorado State University in May 2004.
			</p>
			<button class="button"
				><a href="/doctor-biography-page">Read full bio</a>
			</button>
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
		width: 100%;
		height: 30rem;
		margin-bottom: 1.5rem;
	}

	.title {
		font-size: 2rem;
		font-weight: bold;
	}

	.sub-title {
		font-size: 0.8rem;
		margin-bottom: 2rem;
	}

	.para {
		line-height: 1.75rem;
		margin-bottom: 1rem;
	}

	.button {
		background-color: #008080;
		color: white;
		font-size: 0.75rem;
		padding: 0.5rem 1rem;
		border-radius: 0.25rem;
		cursor: pointer;
	}

	@media (width >= 64rem) {
		.section-container {
			height: 100dvh;
			display: flex;
			align-items: center;
		}

		.content-container {
			display: flex;
			flex-direction: row-reverse;
			gap: 4rem;
		}

		.image {
			width: 50rem;
		}

		.text-container {
			width: 100%;
		}

		.button {
			font-size: 0.8rem;
		}
	}
</style>