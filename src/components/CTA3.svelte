<section class="section-container">
	<div class="content-container">
		<h2 class="title">
			Would you like to give your furry friend the care they deserve?
		</h2>

		<div class="button-container">
			<a href="https://petportal.vet/arkanimalhospitalcasper" target="_blank">
				<button class="button">Existing Client</button>
			</a>
			<a href="#new-client">
				<button class="button">New Client</button>
			</a>
		</div>
	</div>
</section>

<style>
	.section-container {
		height: 70vh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		background-color: #2d2d2d;
	}

	.content-container {
		width: 90vw;
		margin-left: auto;
		margin-right: auto;
		padding: 3rem 0;
	}

	.title {
		font-size: 2rem;
		font-weight: bold;
		margin-bottom: 2.5rem;
		line-height: 2.5rem;
		color: white;
		text-align: center;
	}

	.button-container {
		display: flex;
		gap: 0.5rem;
		margin-top: 1rem;
		justify-content: center;
	}

	.button {
		background-color: #008080;
		color: white;
		font-size: 0.75rem;
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		cursor: pointer;
	}

	@media (width >= 64rem) {
		.button {
			font-size: 0.8rem;
		}
	}
</style>
