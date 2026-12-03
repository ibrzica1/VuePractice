<script setup>
import { computed } from 'vue';


const input = defineModel();
const thereIsInput = computed(()=>{
    if(input.value !== ""){
        return true;
    }else{
        return false;
    }
});
function clearInput() {
    input.value = "";
}

</script>

<template>
    <input v-model="input" type="text" placeholder="Search here...">
    <button v-show="thereIsInput" @click="clearInput">Clear</button>
</template>