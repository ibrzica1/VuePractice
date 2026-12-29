
<script setup lang="ts">
import { ref } from "vue";
import confirm from "../components/ConfirmChildView.vue";

const isClicked = ref<boolean>(false);
const confirmWord = ref<string>('DELETE');
const title = ref<string>('Are you sure you want to delete');

function handleDelete(){
    isClicked.value = true;
}
function cancel(){
    isClicked.value = false;
}
function confirmDelete(){
    isClicked.value = false;
    console.log("Deleted");
}

</script>


<template>
    <button @click="handleDelete">DELETE</button>
        <confirm v-if="isClicked"
        :confirmWord="confirmWord"
            :title="title"
            @cancel="cancel"
            @confirm="confirmDelete"></confirm>
</template>