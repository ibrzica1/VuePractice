
<script setup lang="ts">
import { ref } from "vue";
import searchFilter from "../components/SearchFilterChildView.vue";

const query = ref<string>('');
const filterStatus = ref<'all' | 'active' | 'done'>('all');

function searching(payload: {query:string; status:'all' | 'active' | 'done'}){
    console.log("Searching...",payload);
}

function reseting(){
    console.log("Reseting...");
}

</script>


<template>
    <searchFilter
    v-model:query="query"
    v-model:status="filterStatus"
    @search-submit="searching"
    @reset="reseting"
    ></searchFilter>
</template>