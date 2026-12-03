
<script setup>
    import { ref } from "vue";
import SearchComponent from "../components/SearchComponent.vue";
    let search = ref("");
</script>

<template>
    <p>Search</p>
    <SearchComponent v-model="search"></SearchComponent>
    <p>{{ search }}</p>
    <p>Search length: {{ search.length }} characters</p>
</template>