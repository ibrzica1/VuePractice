
export default {
    template: `
        <div>
            <p>Panel Box</p>
            <slot name="header"></slot>
            <slot></slot>
            <div v-if="showFooter">
                <slot name="footer"></slot>
            </div>
        </div>
    `,
    props: {
        showFooter: {
            type: Boolean,
            default: true
        }
    }
}