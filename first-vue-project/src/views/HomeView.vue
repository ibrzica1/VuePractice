<script setup>
import { useFlash } from '@/composables/useFlash';

    let {flash} = useFlash();

</script>

<template>
  <h1>You did it!</h1>
  <button @click="flash('It works')">Click Me</button>
</template>