const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const mainWrapper = document.getElementById("AllElement");

const API_URL = "https://6b1940ea024dcaf4a4c203ca.mockapi.io/products";

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const newData = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value
    };

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newData)
        });

        form.reset();
        getProducts();
    } catch (error) {
        console.log(error);
    }
});

async function getProducts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const cardsHTML = data.map((product) => `
            <div class="card">
                <h3>${product.name}</h3>
                <p>${product.email}</p>
                <p>${product.phone}</p>
                <button id="edit-btn" onclick="updateProduct('${product.id}', '${product.name}', '${product.email}', '${product.phone}')">EDIT</button>
                <button id="delete-btn" onclick="deleteProduct('${product.id}')">DELETE</button>
            </div>
        `).join("");

        mainWrapper.innerHTML = cardsHTML;
    } catch (error) {
        console.log(error);
    }
}

async function deleteProduct(id) {
    try {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
        getProducts();
    } catch (error) {
        console.log(error);
    }
}

async function updateProduct(id, currentName, currentEmail, currentPhone) {
    const updatedName = prompt("name:", currentName);
    const updatedEmail = prompt("email:", currentEmail);
    const updatedPhone = prompt("phone:", currentPhone);
    if (!updatedName || !updatedEmail || !updatedPhone) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: updatedName,
                email: updatedEmail,
                phone: updatedPhone
            })
        });
        getProducts();
    } catch (error) {
        console.log(error);
    }
}

getProducts();