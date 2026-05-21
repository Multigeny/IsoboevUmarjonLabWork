import { Pizza } from './components/pizza.js';

const typeSelect = document.getElementById('pizzaType');
const sizeRadios = document.querySelectorAll('input[name="size"]');
const toppingsCheck = document.querySelectorAll('.checkbox-group input');
const updateBtn = document.getElementById('updateBtn');
const resetBtn = document.getElementById('resetBtn');
const infoDiv = document.getElementById('pizzaInfo');

let pizza = null;

function getSelectedSize() {
    for (let r of sizeRadios) if (r.checked) return r.value;
    return 'small';
}

function getSelectedToppings() {
    let result = [];
    for (let c of toppingsCheck) if (c.checked) result.push(c.value);
    return result;
}

function update() {
    const type = typeSelect.value;
    const size = getSelectedSize();
    pizza = new Pizza(type, size);
    for (let t of getSelectedToppings()) pizza.addTopping(t);
    
    const typeName = { margherita: 'Маргарита', pepperoni: 'Пепперони', bavarian: 'Баварская' }[pizza.getType()];
    const sizeName = pizza.getSize() === 'small' ? 'Маленькая' : 'Большая';
    const toppingsList = pizza.getToppings().map(t => {
        const names = { mozzarella: 'Сливочная моцарелла', cheeseBort: 'Сырный борт', cheddarParmesan: 'Чеддер и пармезан' };
        return names[t] || t;
    }).join(', ') || 'Нет';
    
    infoDiv.innerHTML = `
        <p><strong>${typeName}</strong> (${sizeName})</p>
        <p>Добавки: ${toppingsList}</p>
        <p>💰 ${pizza.calculatePrice()} руб.</p>
        <p>🔥 ${pizza.calculateCalories()} ккал</p>
    `;
}

function reset() {
    document.querySelector('input[name="size"][value="small"]').checked = true;
    for (let c of toppingsCheck) c.checked = false;
    typeSelect.value = 'margherita';
    update();
}

updateBtn.onclick = update;
resetBtn.onclick = reset;
update();