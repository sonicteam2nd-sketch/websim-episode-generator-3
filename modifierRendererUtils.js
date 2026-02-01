/**
 * Helper to make a section collapsible
 */
export function makeCollapsible(section) {
    const header = section.querySelector('h3');
    if (header) {
        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
    }
}