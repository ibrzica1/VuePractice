
<script setup lang="ts">
import { ref } from "vue";
import ratingStar from "../components/RatingChildView.vue";
const currentRating = ref<number>(0);
const numberOfStars = ref<number>(5);
const readonly = ref<boolean>(false);

</script>


<template>
    <p>Current Rating: {{ currentRating }}</p>
    <ratingStar v-model:rating="currentRating"
                :max="numberOfStars"
                :readonly="readonly"></ratingStar>
</template>