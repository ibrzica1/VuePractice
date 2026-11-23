export default {
    template: `
        <div v-for="club in clubs">
            <p>{{club.name}}</p>
            <p>{{club.stadium}}</p>
            <p>{{club.location}}</p>
            <div v-if="showActions">
                <slot name="actions">
</slot>
            </div>
        </div>
    `,
    props: {
        clubs: {
            type: Array,
            required: true
        }
    }
}