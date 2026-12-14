
<script setup>
import { computed, ref } from 'vue';

    let name = ref("");
    let email = ref("");
    let password = ref("");

    const errors = computed(()=>{
        let errorArray = [];
        if(name.value !== ""){
            if(name.value.trim.length < 2){
                errorArray.push("Name field must be atleast 2 characters");
            }
        }
        if(email.value !== ""){
            if(!email.value.includes("@") || !email.value.includes(".")){
                errorArray.push("Email is in wrong format");
            }
        }
    });
</script>


<template>
    <div>
        <p>Name</p>
        <input type="text" v-model="name">
        <p>Email</p>
        <input type="email" v-model="email">
        <p>Password</p>
        <input type="password" v-model="password">
        <button>SUBMIT</button>
    </div>
</template>
