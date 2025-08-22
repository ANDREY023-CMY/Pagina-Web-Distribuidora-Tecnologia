const inputQuantity = document.querySelector('.input-quantity');
const btnIncrement = document.querySelector('#increment');
const btnDecrement = document.querySelector('#decrement');

let valueByDefault = parseInt(inputQuantity.value);

// Funciones Click

btnIncrement.addEventListener('click', () => {
	valueByDefault += 1;
	inputQuantity.value = valueByDefault;
});

btnDecrement.addEventListener('click', () => {
	if (valueByDefault === 1) {
		return;
	}
	valueByDefault -= 1;
	inputQuantity.value = valueByDefault;
});

// Toggle
// Constantes Toggle Titles
const toggleDescription = document.querySelector(
	'.title-description'
);
const toggleAdditionalInformation = document.querySelector(
	'.title-additional-information'
);
const toggleReviews = document.querySelector('.title-reviews');

// Constantes Contenido Texto
const contentDescription = document.querySelector(
	'.text-description'
);
const contentAdditionalInformation = document.querySelector(
	'.text-additional-information'
);
const contentReviews = document.querySelector('.text-reviews');

// Funciones Toggle
toggleDescription.addEventListener('click', () => {
	contentDescription.classList.toggle('hidden');
});

toggleAdditionalInformation.addEventListener('click', () => {
	contentAdditionalInformation.classList.toggle('hidden');
});

toggleReviews.addEventListener('click', () => {
	contentReviews.classList.toggle('hidden');
});



function changeImage() {
    const selector = document.getElementById('colorSelector');
    const image = document.getElementById('colorImage');
    
    const color = selector.value;
    
    if (color === 'rojo') {
        image.src = 'ruta/a/la/imagen-roja.jpg';  // Cambia esta ruta a la imagen correspondiente
    } else if (color === 'blanco') {
        image.src = 'ruta/a/la/imagen-blanca.jpg';  // Cambia esta ruta a la imagen correspondiente
    } else if (color === 'beige') {
        image.src = 'ruta/a/la/imagen-beige.jpg';  // Cambia esta ruta a la imagen correspondiente
    } else {
        image.src = '';
    }
    
    // Muestra la imagen solo si se seleccionó un color válido
    if (color) {
        image.style.display = 'block';
    } else {
        image.style.display = 'none';
    }
}


