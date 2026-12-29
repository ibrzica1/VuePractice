
<script setup lang="ts">
interface Props {
    max?: number,
    readonly?: boolean
}

const props = withDefaults(defineProps<Props>(),{
    readonly: false
})
const rating = defineModel<number>('rating',{default:0});

function setRating(ratingValue: number){
    rating.value = ratingValue;
}

</script>

<template>
    <div v-for="star in max">
        <button @click="setRating(star)">{{ star }}</button>
    </div>
</template>