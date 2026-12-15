
<script setup>
import { computed, onUpdated, ref } from 'vue';

 const text = ref("");
 const messages = ref([]);
 let numberOfMessages = 0;

 onUpdated(()=>{
    numberOfMessages = messages.value.length;
 });

 function addMessage(){
    messages.value.push(text.value);
 }
</script>

<template>
    <input type="text" v-model="text" placeholder="Write message">
    <button @click="addMessage()">Submit</button>
    <ul v-for="message in messages">
        <li>{{ message }}</li>
    </ul>
    <p>Number of messages: {{ numberOfMessages }}</p>
</template>