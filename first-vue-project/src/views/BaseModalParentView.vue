
<script setup lang="ts">
import { ref } from 'vue';
import baseModal from "../components/BaseModalChildView.vue";

const title = ref<string>('First Modal');
const open = ref<boolean>(false);
</script>

<template>
    <button @click="open = true">Open modal</button>
    <baseModal v-model:is-open="open" :title="title"></baseModal>
</template>