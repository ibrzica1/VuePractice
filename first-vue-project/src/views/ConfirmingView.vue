<script setup>
    import { ref } from "vue";
import confirmCard from "../components/confirmCard.vue";
    const title = ref('title');
    const loading = ref(false);

    function confirm() {
        loading.value = true;
        setTimeout(()=>{
            loading.value = false
            return alert("Confirmed!");
        },2000);
    }
    function cancel() {
        return alert("Canceled!");
    }
</script>

<template>
    <p v-show="loading">Confirming...</p>
    <confirmCard :title="title" :loading="loading" 
    @confirm="confirm" @cancel="cancel">
        hello
    </confirmCard>
</template>