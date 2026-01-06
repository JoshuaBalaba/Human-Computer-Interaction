const cars = [
    { id: 1, name: "Toyota Avanza", price: 50, img: "avanza.jpeg" },
    { id: 2, name: "Mitsubishi Mirage", price: 70, img: "mirage.jpg" },
    { id: 3, name: "Ford Ranger", price: 90, img: "fordrangerraptor.jpg" },
    { id: 4, name: "Ford Everest", price: 90, img: "everest.jpg" },
    { id: 5, name: "Toyota HiLux", price: 85, img: "hilux.jpg" },
    { id: 6, name: "Montero Sports", price: 85, img: "montero-sport.jpg" },
    { id: 7, name: "Xpander", price: 85, img: "xpander.jpg" },
    { id: 8, name: "Toyota Vios", price: 85, img: "vios.jpg" },
    { id: 9, name: "Toyota Wigo", price: 85, img: "wigo.jpg" },
    { id: 10, name: "Toyota HiAce", price: 85, img: "HiAce.jpg" },
    
];

const carList = document.querySelector('.car-list');
const cartList = document.querySelector('.cart-list');
const totalEl = document.getElementById('total');
const cartCount = document.getElementById('cartCount');

let cart = [];

// Display cars
function displayCars() {
    carList.innerHTML = '';
    cars.forEach(car => {
        const carDiv = document.createElement('div');
        carDiv.classList.add('car');
        carDiv.innerHTML = `
            <img src="${car.img}" alt="${car.name}">
            <h3>${car.name}</h3>
            <p>Price per day: ₱${car.price}</p>
            <button onclick="addToCart(${car.id})">RENT CAR</button>
        `;
        carList.appendChild(carDiv);
    });
}

// Add to cart
function addToCart(id) {
    const car = cars.find(c => c.id === id);
    cart.push(car);
    displayCart();
}

// Display cart
function displayCart() {
    cartList.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartList.innerHTML = '<p>No cars added yet.</p>';
    }

    cart.forEach((car, index) => {
        total += car.price;
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
            <span>${car.name}</span>
            <button onclick="removeItem(${index})">❌</button>
        `;
        cartList.appendChild(item);
    });

    totalEl.textContent = total;
    cartCount.textContent = cart.length;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Checkout
document.getElementById('checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert('Thank you for renting!\nTotal: ₱' + totalEl.textContent);
        cart = [];
        displayCart();
    }
});

// Initialize
displayCars();
displayCart();



