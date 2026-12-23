
<script setup lang="ts">
import { onMounted, onUnmounted, onUpdated, ref, watch } from 'vue';

const interval = defineModel<number>('interval',{default:1000});
let timerId = ref();
const hours = ref<number>(0);
const minutes = ref<number>(0);
const seconds = ref<number>(0);

function startInterval(){
   timerId.value = setInterval(()=>{
        if(seconds.value < 59){
            seconds.value++;
        }else{
            seconds.value = 0;
            if(minutes.value < 59){
                minutes.value++;
            }else{
                minutes.value = 0;
                if(hours.value < 23){
                    hours.value++;
                }else{
                    hours.value = 0;
                }
            }
        }
    },interval.value);
}

function resetTime(){
    seconds.value = 0;
    minutes.value = 0;
    hours.value = 0;
}
onMounted(()=>{
    startInterval();
});

onUnmounted(()=>{
    clearInterval(timerId.value);
});

watch(interval,() => {
    clearInterval(timerId.value);
    resetTime();
    startInterval();
});


</script>


<template>
    <div>
        <h1>{{ hours }} : {{ minutes }} : {{ seconds }}</h1>
    </div>
</template>