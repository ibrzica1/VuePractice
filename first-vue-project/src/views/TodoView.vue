
<script setup>
import { computed, ref, watch } from 'vue';

const newLabel = ref('');
const toDo = ref([
    {
        id: 1,
        label: "Wash dishes",
        done: false
    },
    {
        id: 2,
        label: "Mop floor",
        done: false
    },
    {
        id: 3,
        label: "Clean kitchen",
        done: false
    },
]);

const remainingCount = computed(()=>{
    return toDo.value.filter((task) => task.done === false).length;
});

watch(toDo,(newCount,oldCount) => {
    const finishedCount = toDo.value.filter((task) => task.done === true).length;
    console.log("Finished jobs:" + finishedCount);
},
{ deep: true }
);

function calculateId(){
    const lastId = toDo.value.slice(-1)[0].id;
    const newId = lastId + 1;
    return newId;
}

function createTodo() {
    if(newLabel.value.trim()!== ""){
        toDo.value.push({id:calculateId(),label:newLabel.value.trim(),done:false});
        newLabel.value = "";
    }
}

function finishTask(taskId) {
    const taskIndex = toDo.value.findIndex((task) => task.id === taskId);
    if(taskIndex){
        toDo.value[taskIndex].done = true;
    }else{
        console.log("Error: taskIndex doesnt exist");
    }
}

</script>

<template>
    <p>Unfinished Tasks {{ remainingCount }}</p>
    <div v-for="task in toDo">
        <p>{{ task.label }}</p>
        <button @click="finishTask(task.id)">Finished</button>
    </div>
    <p>New Task</p>
    <input type="text" v-model="newLabel">
    <button @click="createTodo">Submit</button>

</template>