
<script setup>
import { ref } from 'vue';

    const count = ref(0);
    const step = ref(1);

    function add() {
        count.value += step.value;
    }

    function sub() {
        count.value -= step.value;
    }

    function reset() {
        count.value = 0;
    }
</script>

<template>
    <button @click="add">+</button>
    <button @click="sub">-</button>
    <p>{{ count }}</p>
    <button @click="reset">Reset</button>
    <input type="number" v-model="step">
</template>