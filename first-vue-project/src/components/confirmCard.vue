<script setup>
defineProps({
    title: {
        type: String,
        required: true
    },
    loading: {
        type: Boolean,
        default: false
    }
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
    <div>
        <slot></slot>
        <h1>{{ title }}</h1>
        <button :disabled="loading" @click="$emit('confirm')">Confirm</button>
        <button @click="$emit('cancel')">Cancel</button>
    </div>
</template>