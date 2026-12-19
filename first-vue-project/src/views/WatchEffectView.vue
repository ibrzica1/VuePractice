
<script setup>
import { computed, onBeforeMount, ref, watchEffect } from 'vue';

    const artikls = ref([
    {
        id: 1,
        name: "milk",
        price: 6,
        qty: 10,
        category: "drink"
    },
    {
        id: 2,
        name: "bread",
        price: 4,
        qty: 20,
        category: "food"
    },
    {
        id: 3,
        name: "pasta",
        price: 5,
        qty: 25,
        category: "food"
    },
    {
        id: 4,
        name: "wine",
        price: 9,
        qty: 15,
        category: "drink"
    },
    {
        id: 5,
        name: "soap",
        price: 7,
        qty: 13,
        category: "sanitary"
    },
]);

const search = ref('');

function loadSavedFilter(){
    try{
        const raw = localStorage.getItem('filter');
        if(raw){
            return JSON.parse(raw);
        }else{
            return null;
        }
    }catch{
        return null;
    }
}

const filteredArtikls = computed(()=>{
    if(search.value){
        return artikls.value.filter(artikl => artikl.name.toLowerCase().includes(search.value.trim().toLowerCase()));
    }else{
        return artikls.value;
    }
});

const savedFilter = loadSavedFilter();

const sortBy = ref(savedFilter?.sortBy ?? '');
const ascending = ref(savedFilter?.ascending ?? null);
const pageSize = ref(savedFilter?.pageSize ?? 0);

watchEffect(()=>{
    localStorage.setItem('filter',JSON.stringify({
        sortBy: sortBy.value,
        ascending: ascending.value,
        pageSize: pageSize.value
    }));
});

function resetFilter(){
    sortBy.value = '';
    ascending.value = '';
    pageSize.value = 0;
}


</script>


<template>
    <div>
        <select v-model="sortBy">
            <option value="" selected>None</option>
            <option value="name">Name</option>
            <option value="price">Price</option>
        </select>
        <select v-model="ascending">
            <option value="" selected>None</option>
            <option value="ascending">Ascending</option>
            <option value="descending">Descending</option>
        </select>
        <select v-model="pageSize">
            <option value="" selected>None</option>
            <option value="3">3</option>
            <option value="5">5</option>
        </select>
        <button @click="resetFilter">Reset Filter</button>
    </div>
    
    <input v-model="search" type="text" placeholder="Search artikls...">
    <div v-for="item in filteredArtikls" :key="item.id">
        <div>
            <p>{{ item.name }}</p>
            <p>{{ item.price }}</p>
        </div>
    </div>
</template>