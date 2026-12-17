
<script setup>
import { reactive, toRefs } from 'vue';

const form = reactive({
    name: "Igor",
    email: "igorb@gmail.com",
    password: "123456"
});

const {name,email,password} = toRefs(form);
</script>

<template>
    <p>{{ name }}</p>
    <p>{{ email }}</p>
    <p>{{ password }}</p>
</template>