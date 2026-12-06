const bilder = [
 {fil:'cla.webp', text:'CLA Shooting Brake – sportig kombi', alt:'Illustration av en sportig kombi'},
 {fil:'e.webp', text:'E-klass – komfortabel sedan', alt:'Illustration av en sedan'},
 {fil:'glc.webp', text:'GLC – rymlig SUV', alt:'Illustration av en SUV'}
];
let index = 0;
function visa(steg) {
 index = (index + steg + bilder.length) % bilder.length;
 const bild = document.querySelector('#bild');
 bild.src = bilder[index].fil;
 bild.alt = bilder[index].alt;
 document.querySelector('#text').textContent = bilder[index].text;
}
document.querySelector('#bak').addEventListener('click', () => visa(-1));
document.querySelector('#fram').addEventListener('click', () => visa(1));
