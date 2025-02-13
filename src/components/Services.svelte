<script>
	import Wellness from '../components/Wellness.svelte';
	import IllnessUrgentCare from '../components/IllnessUrgentCare.svelte';
	import EmergencyService from '../components/EmergencyService.svelte';
	import Surgery from '../components/Surgery.svelte';
	import Dentistry from '../components/Dentistry.svelte';
	import Boarding from '../components/Boarding.svelte';
</script>

<section id="services">
	<div class="@container w-90vw mx-auto py-12">
		<h2 class="text-4xl mb-8 font-bold lg:mb-12">Our Services</h2>
		<div class="flex flex-col gap-4 lg:grid lg:grid-cols-3">
			<Wellness />
			<IllnessUrgentCare />
			<EmergencyService />
			<Surgery />
			<Dentistry />
			<Boarding />
		</div>
	</div>
</section>
