<script>
	import rabbitImage from '$lib/assets/blue-rabbit-logo.webp';
	import companyLogo from '$lib/assets/Ark-Animal-Hospital-logo.webp';
	import facebookLogo from '$lib/assets/facebook.webp';
</script>

<section>
	<div class="@container w-90vw mx-auto py-12 flex justify-between">
		<div class="flex gap-6 items-start">
			<div class="flex flex-col items-center gap-2">
				<img
					src={companyLogo}
					alt="A company logo"
					class="h-10 w-10 rounded-full"
				/>
				<a
					href="https://www.facebook.com/ArkAnimalHopsitalCasperWyoming/"
					aria-label="Button that directs you to the Ark Animal Hospital Facebook page"
				>
					<img src={facebookLogo} alt="Facebook logo" class="h-6 w-6" />
				</a>

				<a
					href="https://arkanimalhospital.bluerabbitrx.com/"
					aria-label="Button that directs you to the Blue Rabbit Rx website"
				>
					<img
						src={rabbitImage}
						alt="Logo of a blue rabbit"
						class="h-6 w-6"
					/>
				</a>
			</div>

			<div class="text-[0.6rem] flex flex-col gap-1 lg:text-xs">
				<p>Friday: 7:30am-5:30pm</p>
				<p>Saturday: Closed</p>
				<p>Sunday: Closed</p>
				<p>Monday: 7:30am-5:30pm</p>
				<p>Tuesday: 7:30am-5:30pm</p>
				<p>Wednesday: 7:30am-5:30pm</p>
				<p>Thursday: 7:30am-1pm</p>
			</div>
			<div class="text-[0.6rem] flex flex-col gap-1 lg:text-xs">
				<p>Thanksgiving: closed Nov 26th & 27th</p>
				<p>Christmas: closed Dec 24th & 25th</p>
				<p>New Years: closed Dec 31st & Jan 1st</p>
			</div>
		</div>

		<div class="text-[0.6rem] flex flex-col justify-between lg:text-xs">
			<p>4171 Swingle Road <br /> Casper, WY 82604</p>
			<p>arkahcasper@gmail.com</p>

			<div>
				<p>Main: (307)234-1260</p>
				<p>Fax: (307)337-1159</p>
			</div>
		</div>
	</div>
</section>
