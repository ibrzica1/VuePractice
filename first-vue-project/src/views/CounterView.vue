<script setup>
import { computed, ref } from 'vue';
import { useToggle } from '@/composables/useToggle';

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
    let showDiv = ref(true);
    let {toggle} = useToggle();

    function increase() {
        counter.value += 1;
    }

    function decrease() {
        counter.value -= 1;
    }


</script>

<template>
    <div v-show="showDiv">
        <h1 class="text-danger">{{ statusLabel }}</h1>
        <p>{{ counter }}</p>
        <button @click="increase" :disabled="statusLabel === 'maximum'">+</button>
        <button @click="decrease" :disabled="statusLabel === 'empty'">-</button>
    </div>
    <button @click="showDiv = toggle(showDiv)">Toggle</button>
</template>