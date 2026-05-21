export const config = {
    pizzaBase: {
        margherita: { price: 500, calories: 300 },
        pepperoni: { price: 800, calories: 400 },
        bavarian: { price: 700, calories: 450 }
    },
    size: {
        small: { price: 100, calories: 100 },
        large: { price: 200, calories: 200 }
    },
    toppings: {
        mozzarella: {
            small: { price: 50, calories: 20 },
            large: { price: 50, calories: 20 }
        },
        cheeseBort: {
            small: { price: 150, calories: 50 },
            large: { price: 300, calories: 50 }
        },
        cheddarParmesan: {
            small: { price: 150, calories: 50 },
            large: { price: 300, calories: 50 }
        }
    }
};

export class Pizza {
    constructor(type, size) {
        this.type = type;
        this.size = size;
        this.toppings = [];
    }
    addTopping(topping) {
        if (!this.toppings.includes(topping)) this.toppings.push(topping);
    }
    removeTopping(topping) {
        const index = this.toppings.indexOf(topping);
        if (index !== -1) this.toppings.splice(index, 1);
    }
    getToppings() {
        return [...this.toppings];
    }
    getSize() {
        return this.size;
    }
    getType() {
        return this.type;
    }
    calculatePrice() {
        const base = config.pizzaBase[this.type];
        const sizePrice = config.size[this.size].price;
        let total = base.price + sizePrice;
        this.toppings.forEach(t => {
            total += config.toppings[t][this.size].price;
        });
        return total;
    }
    calculateCalories() {
        const base = config.pizzaBase[this.type];
        const sizeCal = config.size[this.size].calories;
        let total = base.calories + sizeCal;
        this.toppings.forEach(t => {
            total += config.toppings[t][this.size].calories;
        });
        return total;
    }
}