
<script setup>
import { ref, watch,  } from 'vue';

const query = ref('');
const history = ref([]);

watch(query,(newQuery)=>{
    if(!history.value.includes(query.value)){
        history.value.push(newQuery);
    }
});
</script>


<template>
    <input type="text" v-model="query" placeholder="Query">
</template>