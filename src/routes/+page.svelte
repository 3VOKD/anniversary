<script lang="ts">
	//re

	let pressed = $state(false);
	let prepped = $state(true);

	function on_press() {
		pressed = true;

		setTimeout(() => {
			prepped = true;
		}, 1000);
	}
</script>

<section class="h-screen w-screen bg-noir">
	<div class="flex size-full items-center justify-center">
		<iframe
			class="size-full transition-all duration-1000 ease-in-out"
			class:invisible={!prepped}
			class:opacity-0={!prepped}
			class:opacity-100={prepped}
			src="/game/index.html"
			title="Godot Game"
			allow="autoplay;fullscreen;cmaf"
		></iframe>

		<!--
		<div
			class="absolute flex h-1/3 w-[80%] flex-col items-center justify-center rounded-3xl bg-slat transition-all duration-1000 ease-in-out"
			class:scale-100={!pressed}
			class:opacity-100={!pressed}
			class:opacity-0={pressed}
			class:scale-90={pressed}
			class:invisible={prepped}
			ontouchstart={on_press}
			role="region"
		>
			<p class="text-center font-jac text-4xl text-black">What is this?</p>
		</div>
-->
		<div class="absolute size-20 animate-spin bg-amber-200"></div>
	</div>
</section>
