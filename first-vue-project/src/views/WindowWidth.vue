<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';

    const windowWidth = ref(window.innerWidth);
    onMounted(()=>{
        const intervalId = setInterval(()=>{
            windowWidth.value = window.innerWidth;
        },1000);
    });
    const machine = computed(()=>{
        if(windowWidth.value <= 430){
            return "Phone";
        }
        if(windowWidth.value > 430 && windowWidth.value <= 1000){
            return "Tablet";
        }
        if(windowWidth.value > 1000){
            return "PC";
        }else{
            return "error";
        }
    });
    onUnmounted(()=>{
        if(intervalId !== null){
            clearInterval(intervalId)
        }
    });
</script>


<template>
    <p>{{ machine }}</p>
</template>