
<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
let mouseY = ref(0);

function handleEventY(event){
    mouseY.value = event.clientY;
}

onMounted(()=>{
    window.addEventListener("mousemove",handleEventY);
});

onUnmounted(()=>{
    window.removeEventListener("mousemove",handleEventY);
});

</script>


<template>
    <p>{{mouseY}}</p>
</template>