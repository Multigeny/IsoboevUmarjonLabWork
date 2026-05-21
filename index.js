import { Pizza } from './components/pizza.js';

const pizzaItems = document.querySelectorAll('.pizza-item');
const sizeBtns = document.querySelectorAll('.size-btn');
const toppingChecks = document.querySelectorAll('.topping-card input[type="checkbox"]');
const btnSubtext = document.querySelector('.btn-subtext');

let currentType = 'margherita';
let currentSize = 'small';
let currentToppings = [];

function setActivePizza(type) {
    pizzaItems.forEach(item => {
        const span = item.querySelector('span');
        let itemType = '';
        if (span.innerText.includes('Пепперони')) itemType = 'pepperoni';
        else if (span.innerText.includes('Маргарита')) itemType = 'margherita';
        else if (span.innerText.includes('Баварская')) itemType = 'bavarian';
        
        if (itemType === type) {
            item.style.border = '2px solid #eb6c2f';
            item.style.borderRadius = '12px';
            item.style.padding = '4px';
        } else {
            item.style.border = 'none';
            item.style.padding = '0';
        }
    });
}

function updateToppingsList() {
    currentToppings = [];
    toppingChecks.forEach(cb => {
        if (cb.checked) {
            let val = cb.value;
            if (val === 'cheese-border') currentToppings.push('cheeseBort');
            else if (val === 'cheddar') currentToppings.push('cheddarParmesan');
            else currentToppings.push(val);
        }
    });
}

function updateOrderButton() {
    const pizza = new Pizza(currentType, currentSize);
    currentToppings.forEach(t => pizza.addTopping(t));
    const price = pizza.calculatePrice();
    const calories = pizza.calculateCalories();
    btnSubtext.textContent = `${price} ₽ (${calories} кКалл)`;
}

pizzaItems.forEach(item => {
    item.addEventListener('click', () => {
        const span = item.querySelector('span');
        if (span.innerText.includes('Пепперони')) currentType = 'pepperoni';
        else if (span.innerText.includes('Маргарита')) currentType = 'margherita';
        else if (span.innerText.includes('Баварская')) currentType = 'bavarian';
        setActivePizza(currentType);
        updateToppingsList();
        updateOrderButton();
    });
});

sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSize = btn.innerText === 'Маленькая' ? 'small' : 'large';
        updateToppingsList();
        updateOrderButton();
    });
});

toppingChecks.forEach(cb => {
    cb.addEventListener('change', () => {
        updateToppingsList();
        updateOrderButton();
    });
});

setActivePizza('margherita');
updateToppingsList();
updateOrderButton();