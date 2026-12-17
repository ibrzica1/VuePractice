
<script setup>
import { ref, watch, watchEffect } from 'vue';

const note = ref("");
const darkMode = ref(false);

watch(note, (newVal,oldVal) => {
    localStorage.setItem('newNote',newVal);
    localStorage.setItem('oldNote',oldVal);
});

watchEffect(()=>{
    console.log(note.value);
    console.log(darkMode.value);
});

</script>

<template>
    <input type="text" v-model="note" placeholder="Write note">
    <input type="checkbox" v-model="darkMode">
</template>