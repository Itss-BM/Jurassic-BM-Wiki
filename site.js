// Lightbox, the filter of the animals, and folded parts that open when a link leads into them.
const light = document.getElementById('light');
document.addEventListener('click', event => {
    const img = event.target.closest('.shot img');
    if (img) {
        light.querySelector('img').src = img.src;
        light.querySelector('img').alt = img.alt;
        light.querySelector('p').textContent = img.closest('figure').querySelector('figcaption')?.textContent ?? '';
        light.showModal();
    } else if (event.target.closest('dialog.light')) {
        light.close();
    }
});
for (const button of document.querySelectorAll('.filter button')) {
    button.addEventListener('click', () => {
        for (const other of document.querySelectorAll('.filter button')) other.setAttribute('aria-pressed', String(other === button));
        for (const card of document.querySelectorAll('#dinos > li')) card.hidden = button.dataset.show !== '' && card.dataset.group !== button.dataset.show;
    });
}
function open() {
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    const folded = target && target.closest('details');
    if (folded) { folded.open = true; target.scrollIntoView(); }
}
addEventListener('hashchange', open);
open();
