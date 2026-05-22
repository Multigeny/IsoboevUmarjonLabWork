// -------- КЛАССЫ --------

class Topping {
    constructor(name, price, calories) {
        this.name = name;
        this.price = price;
        this.calories = calories;
    }
}

class Size {
    constructor(name, priceMod, caloriesMod) {
        this.name = name;
        this.priceMod = priceMod;
        this.caloriesMod = caloriesMod;
    }
}

class Pizza {
    constructor(name, basePrice, baseCalories) {
        this.name = name;
        this.basePrice = basePrice;
        this.baseCalories = baseCalories;
        this.size = null;
        this.toppings = [];
    }

    setSize(size) {
        this.size = size;
    }

    addTopping(topping) {
        const alreadyHas = this.toppings.some(t => t.name === topping.name);
        if (!alreadyHas) {
            this.toppings.push(topping);
        }
    }

    removeTopping(toppingName) {
        this.toppings = this.toppings.filter(t => t.name !== toppingName);
    }

    getToppings() {
        return this.toppings.map(t => t.name);
    }

    getToppingsFull() {
        return this.toppings;  // возвращаем полные объекты для отображения
    }

    getSize() {
        return this.size ? this.size.name : 'не выбран';
    }

    calculatePrice() {
        let total = this.basePrice;
        if (this.size) total += this.size.priceMod;
        for (let t of this.toppings) total += t.price;
        return total;
    }

    calculateCalories() {
        let total = this.baseCalories;
        if (this.size) total += this.size.caloriesMod;
        for (let t of this.toppings) total += t.calories;
        return total;
    }
}

// -------- ДАННЫЕ --------

const sizes = {
    small: new Size('Маленькая', 100, 100),
    large: new Size('Большая', 200, 200)
};

const pizzas = {
    margherita: new Pizza('Маргарита', 500, 300),
    pepperoni: new Pizza('Пепперони', 800, 400),
    bavarian: new Pizza('Баварская', 700, 450)
};

const toppingsList = {
    mozzarella: new Topping('Моцарелла', 50, 20),
    cheeseBoard: new Topping('Сырный борт', 150, 50),
    parmesan: new Topping('Чедер и пармезан', 150, 50)
};

// -------- СОСТОЯНИЕ --------

let currentPizza = pizzas.margherita;

// -------- ОБНОВЛЕНИЕ ИНТЕРФЕЙСА --------

function updateUI() {
    document.getElementById('pizza-name').innerText = currentPizza.name;
    document.getElementById('pizza-size').innerText = currentPizza.getSize();
    
    // Отрисовываем список добавок с кнопками удаления
    const toppingsContainer = document.getElementById('toppings-list');
    const toppings = currentPizza.getToppingsFull();
    
    if (toppings.length === 0) {
        toppingsContainer.innerHTML = '<em>нет добавок</em>';
    } else {
        toppingsContainer.innerHTML = '';
        toppings.forEach((topping, index) => {
            const div = document.createElement('div');
            div.className = 'topping-item';
            div.innerHTML = `
                ${topping.name} (+${topping.price}₽ / +${topping.calories}ккал)
                <button class="remove-topping-btn" data-name="${topping.name}">✖ Удалить</button>
            `;
            toppingsContainer.appendChild(div);
        });
        
        // Навешиваем обработчики на кнопки удаления
        document.querySelectorAll('.remove-topping-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const toppingName = btn.getAttribute('data-name');
                currentPizza.removeTopping(toppingName);
                updateUI();
                updateActiveButtons();
            });
        });
    }
    
    document.getElementById('pizza-price').innerText = currentPizza.calculatePrice();
    document.getElementById('pizza-calories').innerText = currentPizza.calculateCalories();
    
    updateActiveButtons();
}

// -------- ОБРАБОТЧИКИ --------

function selectPizza(pizzaKey) {
    currentPizza = pizzas[pizzaKey];
    updateUI();
}

function selectSize(sizeKey) {
    currentPizza.setSize(sizes[sizeKey]);
    updateUI();
}

function addTopping(toppingKey) {
    currentPizza.addTopping(toppingsList[toppingKey]);
    updateUI();
}

// -------- КНОПКИ --------

function renderPizzaButtons() {
    const container = document.getElementById('pizza-buttons');
    container.innerHTML = '';
    for (let key in pizzas) {
        const btn = document.createElement('button');
        btn.innerText = pizzas[key].name;
        btn.onclick = () => selectPizza(key);
        btn.setAttribute('data-pizza', key);
        container.appendChild(btn);
    }
}

function renderSizeButtons() {
    const container = document.getElementById('size-buttons');
    container.innerHTML = '';
    for (let key in sizes) {
        const btn = document.createElement('button');
        btn.innerText = sizes[key].name;
        btn.onclick = () => selectSize(key);
        btn.setAttribute('data-size', key);
        container.appendChild(btn);
    }
}

function renderToppingsButtons() {
    const container = document.getElementById('toppings-buttons');
    container.innerHTML = '';
    for (let key in toppingsList) {
        const btn = document.createElement('button');
        btn.innerText = toppingsList[key].name;
        btn.onclick = () => addTopping(key);
        container.appendChild(btn);
    }
}

function updateActiveButtons() {
    const pizzaBtns = document.querySelectorAll('#pizza-buttons button');
    pizzaBtns.forEach(btn => {
        const pizzaKey = btn.getAttribute('data-pizza');
        if (pizzas[pizzaKey] === currentPizza) {
            btn.classList.add('active-btn');
        } else {
            btn.classList.remove('active-btn');
        }
    });

    const sizeBtns = document.querySelectorAll('#size-buttons button');
    sizeBtns.forEach(btn => {
        const sizeKey = btn.getAttribute('data-size');
        if (currentPizza.size && sizes[sizeKey] === currentPizza.size) {
            btn.classList.add('active-btn');
        } else {
            btn.classList.remove('active-btn');
        }
    });
}

// -------- ЗАПУСК --------

renderPizzaButtons();
renderSizeButtons();
renderToppingsButtons();
updateUI();