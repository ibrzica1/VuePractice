
<script setup lang="ts">
interface Props {
    title: string
    closeOnBackdrop?: boolean
}
const props = withDefaults(defineProps<Props>(),{
    closeOnBackdrop: true
});

const emit = defineEmits({
    opened: [],
    closed: []
});

const isOpen = defineModel<boolean>('isOpen',{default:false});

function close(){
    isOpen.value = false;
    emit('closed');
}
</script>

<template>
    <div v-if="isOpen">
        <header>
            <p>{{ props.title }}</p>
            <button @click="close">X</button>
        </header>
    </div>
    
</template>