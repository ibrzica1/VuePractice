
<script setup>
import { computed, reactive, ref, toRefs } from 'vue';

const form = reactive({
    fullName: "",
    email: "",
    age: null,
    agreed: false
});

const {fullName,email,age,agreed} = toRefs(form);

const errors = computed(() => {
  return {
    fullName: !(fullName.value && fullName.value.trim().length > 2),
    email: !(email.value && email.value.includes('@') && email.value.includes('.')),
    age: !(age.value && age.value >= 18),
    agreed: agreed.value !== true
  }
})

const isFormValid = computed(()=>{
    if(Object.values(errors.value).every(error => error === false)){
        return true;
    }else{
        return false;
    }
});

</script>

<template>
    <form action="/something" method="post">
        <h1>Form</h1>
        <p>Full Name</p>
        <input :class="errors.fullName === true ? 'hasError' : 'noError'" 
            type="text" v-model="fullName" placeholder="e.g. Igor Brzica">
        <p v-if="errors.fullName" style="color: red;">
            Full name must be longer than 3 characters</p>
        <p>Email</p>
        <input :class="errors.email === true ? 'hasError' : 'noError'" 
        type="text" v-model="email" placeholder="e.g. something@gmail.com">
        <p v-if="errors.email" style="color: red;">
            Invalid email</p>
        <p>Age</p>
        <input :class="errors.age === true ? 'hasError' : 'noError'"
        type="text" v-model="age" placeholder="Your age">
        <p v-if="errors.age" style="color: red;">
            Must be adult</p>
        <p>Do you agree</p>
        <input type="checkbox" v-model="agreed">
        <button :disabled="!isFormValid">Submit</button>
    </form>
</template>

<style scoped>
    .hasError{
        border-color: red;
        &:focus{
            outline: none;
        }
    }

    .noError{
        border-color: green;
        &:focus{
            outline: none;
        }
    }
</style>