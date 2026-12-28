
<script setup lang="ts">
import { useTemplateRef } from 'vue';


const input1 = useTemplateRef('input_1');
const input2 = useTemplateRef('input_2');
const input3 = useTemplateRef('input_3');
const input4 = useTemplateRef('input_4');

</script>


<template>
    <input type="text" ref="input_1" class="input">
    <input type="text" ref="input_2" class="input">
    <input type="text" ref="input_3" class="input">
    <input type="text" ref="input_4" class="input">
</template>

<style scoped>
    .input{
        width: 60px;
        margin: 10px;
    }
</style>