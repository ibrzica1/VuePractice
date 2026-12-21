<script setup lang="ts">
import { computed, ref } from 'vue';


const query = defineModel<string>('query', { default:'' });
const status = defineModel<'all' | 'active' | 'done'>('status', {default:'all'});    
const error = ref('');
const emit = defineEmits<{
    searchSubmit: [payload: {query: string, status:'all' | 'active' | 'done'}]
    reset: []
}>();
function handleSubmit(){
    console.log('submited');
    const trimmed = query.value.trim();
    if(trimmed.length < 2){
        error.value = "Query must be atleast 2 characters";
        query.value = "";
        return;
    }else{
        error.value = "";
        query.value = "";
        emit('searchSubmit',{query:trimmed,status:status.value})
    }
}

function reset(){
    query.value = "";
    status.value = "all";
    error.value = "";
    emit('reset');
}

</script>

<template>
    <form @submit.prevent="handleSubmit">
        <p v-if="error">{{ error }}</p>
        <input type="text" v-model="query" placeholder="Query...">
        <select v-model="status">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="done">Done</option>
        </select>
        <button type="submit">Search</button>
    </form>
    <button @click="reset">Reset</button>
</template>