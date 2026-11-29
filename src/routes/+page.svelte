<script lang="ts">
  //re

  let pressed=$state(false);
  let prepped=$state(false);

  function on_press(){
    pressed = true;

    setTimeout(()=>{
      prepped = true;
    }, 1000);
  }
</script>

<section class="w-screen h-screen bg-noir">
  <div class="size-full flex items-center justify-center">
    <iframe
      class="size-full transition-all ease-in-out duration-1000"
      class:invisible={!prepped}
      class:opacity-0={!prepped}
      class:opacity-100={prepped}
      src="/game/index.html" 
      title="Godot Game"    
      allow="autoplay; fullscreen; cmaf"
    ></iframe>

    <div class="w-[80%] h-1/3 flex flex-col bg-slat rounded-3xl items-center justify-center absolute transition-all ease-in-out duration-1000"
          class:scale-100={!pressed}
          class:opacity-100={!pressed}
          class:opacity-0={pressed}
          class:scale-90={pressed}
          class:invisible={prepped}
          ontouchstart={on_press}
          role="region">
      <p class="text-4xl text-black font-jac text-center">What is this?</p>
    </div>
  </div>
</section>
