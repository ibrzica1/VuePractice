<script setup>
import { computed, ref } from 'vue';

const products = [
    {
        id: 1,
        name: "Lamp",
        category: "electronics",
        price: 15.99,
        inStock: true
    },
    {
        id: 2,
        name: "Televisin",
        category: "electronics",
        price:215.99,
        inStock: false
    },
    {
        id: 3,
        name: "Chair",
        category: "furniture",
        price: 75.99,
        inStock: true
    },
    {
        id: 4,
        name: "Couch",
        category: "furniture",
        price: 115.99,
        inStock: false
    },
];

let searchQuery = ref("");
let category = ref("all");
let filteredProducts = computed(()=>{
    if(searchQuery.value.length > 1){
        return products.filter(product => product.name.toLowerCase().includes(searchQuery.value.toLowerCase().trim()));
    };
    if(category.value !== "all"){
        return products.filter(product => product.category === category.value);
    }else{
        return products;
    };
});
let totalPrice = computed(()=>{
    if(filteredProducts.value){
        return filteredProducts.value.map(product => product.price)
                                .reduce((a,b) => {return a + b});
    }else{
        return 0;
    }
});
</script>

<template>
    <p>Search</p>
    <input v-model="searchQuery" type="text" placeholder="Search products">
    <select v-model="category">
        <option value="all">All</option>
        <option value="electronics">Electronics</option>
        <option value="furniture">Furniture</option>
    </select>
    <div v-for="product in filteredProducts">
        <div>
            <p>{{ product.name }}</p>
            <p>{{ product.price }}</p>
        </div>
    </div>
    <h3>Total price: {{ totalPrice }}</h3>
</template>