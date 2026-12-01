export function useToggle() {
    function toggle(value) {
        return !value;
    }

    return { toggle };
}