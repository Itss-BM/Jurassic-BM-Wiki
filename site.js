// Lightbox, the filter of the animals, the seal of the secrets page.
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
document.getElementById('open')?.addEventListener('click', () => {
    document.getElementById('sealed').hidden = false;
    document.getElementById('seal').hidden = true;
});
