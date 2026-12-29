
<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue';

interface Props {
    confirmWord: string,
    title: string
}

const props = withDefaults(defineProps<Props>(),{
    confirmWord: "DELETE"
});

const input = useTemplateRef<HTMLInputElement>('input-element');
onMounted(()=>{
    input.value?.focus();
});

const typedWord = ref<string>('');
const wordsMatch = ref<boolean>(true);
const emit = defineEmits({
    confirm: [],
    cancel: []
});

function checkInput(){
    if(typedWord.value.trim() === props.confirmWord){
        wordsMatch.value = false;
    }
}

function cancelDelete(){
    typedWord.value = "";
    wordsMatch.value = true;
    emit('cancel');
}

function confirmDelete(){
    typedWord.value = "";
    wordsMatch.value = true;
    emit('confirm');
}

</script>


<template>
    <p>{{ props.title }}</p>
    <input type="text" 
    v-model="typedWord"
    @input="checkInput"
    ref="input-element"  placeholder="Type Delete">
    <button @click="cancelDelete">CANCEL</button>
    <button :disabled="wordsMatch"
            @click="confirmDelete">CONFIRM</button>
</template>