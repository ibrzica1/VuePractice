export default {
    template: `
        <form @submit.prevent="validateForm">
            <label for="">Job Form</label>
            <p v-if="errorMessage">{{errorMessage}}</p>
            <input type="text" v-model="title" placeholder="Enter title">
            <button type="submit">SUBMIT</button>
        </form>
    `,
    data() {
        return {
            title: null,
            errorMessage: null
        }
    },
    methods: {
        validateForm() {
            this.errorMessage = null;
            if(!this.title){
                this.errorMessage = "Title input is empty";
                return;
            }
            this.$emit('addJob',{title:this.title});
        }
    }
}