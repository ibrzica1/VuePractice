
<script setup>
import { onMounted, ref } from 'vue';

    const inputSearch = ref("");
    let width = "";

    onMounted(()=>{
        inputSearch.value?.focus();
        width = inputSearch.value?.offsetWidth;
    });
</script>

<template>
    <input type="text" ref="inputSearch" placeholder="Enter text...">
    <p>Width: {{ width }}</p>
</template>