
<script setup>
import { ref, watch } from 'vue';

    const balance = ref(100);
    const lastAlert = ref([]);

    watch(balance,(newVal,oldVal) => {
        lastAlert.value = [];
        if(Math.abs(newVal - oldVal) > 50){
            lastAlert.value.push('Big change on account: Previuse balance: ' + oldVal + ' New balance: ' + newVal);
        }
        if(balance.value < 0){
            lastAlert.value.push('Warning! Negative balance: ' + newVal);
        }
    });

    function calculateBalance(number){
        balance.value += number;
    }

    function resetBalance(){
        balance.value = 100;
    }
</script>


<template>
    <div v-for="alert in lastAlert">
        <p style="color: red;">{{ alert }}</p>
    </div>
    <p>{{ balance }}</p>
    <div>
        <button @click="calculateBalance(-75)">-75</button>
        <button @click="calculateBalance(-10)">-10</button>
        <button @click="calculateBalance(10)">10</button>
        <button @click="calculateBalance(75)">75</button>
        <button @click="resetBalance">Reset</button>
    </div>
    
</template>