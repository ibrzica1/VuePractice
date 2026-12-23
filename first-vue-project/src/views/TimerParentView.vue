
<script setup lang="ts">
import { onUpdated, ref } from 'vue';
import timer from "../components/TimerChildView.vue";

const intervalMs = ref<number>(1000);
const autostart = ref<boolean>(true);
const updatedNumber = ref<number>(0); 

onUpdated(()=>{
    updatedNumber.value++;
});

</script>


<template>
    <div style="display: flex;">
        <input type="number" v-model="intervalMs">
        <p>Set Interval</p>
    </div>
    <div style="display: flex;">
        <input type="checkbox" v-model="autostart">
        <p>Set Autostart</p>
    </div>
    
    <timer v-model:interval="intervalMs"></timer>
    <p>This was updated {{ updatedNumber }} times</p>
</template>