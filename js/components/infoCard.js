
export default {
    template: `
        <div class="card">
            <p v-if="isImportant">Important info</p>
            <slot></slot>
        </div>
    `,
    props: {
        isImportant: {
            type: Boolean,
            default: false
        }
    }
}