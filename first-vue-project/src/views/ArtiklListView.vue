
<script setup>
import { computed, ref } from 'vue';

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

const category = ref("all");
const searchName = ref("");
const tax = ref(25);
const filtereditems = computed(()=>{
    if(searchName.value.length > 0){
        if(category.value !== "all" && category.value){
            return artikls.value.filter(item => item.name.toLowerCase().includes(searchName.value.trim().toLowerCase()) && item.category === category.value);
        } else {
            return artikls.value.filter(item => item.name.includes(searchName.value.trim().toLowerCase()));
        }
    }
    if(category.value !== "all" && category.value){
        return artikls.value.filter(item => item.category === category.value);
    }
    else{
        return artikls.value
    }
});

const summary = computed(()=>{
            const totalQty = filtereditems.value.reduce((a,b)=> a + b.qty,0);
            const subtotal = filtereditems.value.reduce((a,b)=> a + b.price * b.qty ,0);
            const totalTax = subtotal * (tax.value / 100);
            const grandTotal = subtotal + totalTax;

            return {
                totalQty,
                subtotal,
                taxRate: tax.value,
                totalTax,
                grandTotal,
            };
        });

function addQuantity(itemId){
    var itemIndex = artikls.value.findIndex(x => x.id === itemId);
    artikls.value[itemIndex].qty += 1; 
}

function removeQuantity(itemId){
    var itemIndex = artikls.value.findIndex(x => x.id === itemId);
    if(artikls.value[itemIndex].qty > 1){
        artikls.value[itemIndex].qty -= 1; 
    }
}

</script>

<template>
    <p>Search Artikl</p>
    <input type="text" v-model="searchName" placeholder="Search here...">
    <select v-model="category">
        <option value="all">All</option>
        <option value="food">Food</option>
        <option value="drink">Drink</option>
        <option value="sanitary">Sanitary</option>
    </select>
    <ul v-for="item in filtereditems">
        <li>
           <p>Name: {{ item.name }}</p> 
           <p>Quantity: {{ item.qty }}</p>
            <button @click="removeQuantity(item.id)">-</button>
            <button @click="addQuantity(item.id)">+</button>
        </li>
    </ul>
    <h3>Summary</h3>
    <div v-if="summary">
        <p>Total Quantity: {{ summary.totalQty }}</p>
        <p>Subtotal: {{ summary.subtotal }} eur</p>
        <p>Total Tax: {{ summary.totalTax }} eur</p>
        <p>Grand Total: {{ summary.grandTotal }} eur</p>
    </div>
</template>