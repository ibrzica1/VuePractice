
<script setup>
import { computed, ref } from 'vue';

const cart = ref([
    {
        id: 1,
        name: "Bread",
        price: 3,
        qty: 10
    },
    {
        id: 2,
        name: "Milk",
        price: 2,
        qty: 12
    },
    {
        id: 3,
        name: "Oil",
        price: 3,
        qty: 14
    },
    {
        id: 4,
        name: "Coffee",
        price: 6,
        qty: 9
    },
    {
        id: 5,
        name: "Juice",
        price: 7,
        qty: 17
    },
]);

const itemNumber = computed(()=>{
    return cart.value.length;
});

const totalPrice = computed(()=>{
    return cart.value.reduce((a,b)=> a + b.price,0);
});

function increaseAmount() {
    cart.value.forEach(item => {
        item.qty += 1;
    });
}
</script>

<template>
    <button @click="increaseAmount">Increase quantity</button>
    <ul v-for="item in cart">
        <li>Name: {{ item.name }}</li>
        <li>Quantity: {{ item.qty }}</li>
    </ul>

    <p>Item quantity: {{ itemNumber }}</p>
    <p>Total: {{ totalPrice }}</p>
</template>