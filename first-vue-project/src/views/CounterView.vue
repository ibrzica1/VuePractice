<script setup>
import { computed, ref } from 'vue';

    let counter = ref(0);
    let statusLabel = computed(()=>{
        if(counter.value === 0){
           return "empty";
        }else if(counter.value >= 10){
           return "maximum";
        }else{
          return "active";
        }
    });

    function increase() {
        counter.value += 1;
    }

    function decrease() {
        counter.value -= 1;
    }
</script>

<template>
  <h1 class="text-danger">{{ statusLabel }}</h1>
  <p>{{ counter }}</p>
  <button @click="increase" :disabled="statusLabel === 'maximum'">+</button>
  <button @click="decrease" :disabled="statusLabel === 'empty'">-</button>
  
</template>