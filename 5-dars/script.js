const API_URL = "https://fakestoreapi.com/products";
const PageTitle = document.getElementById("page-title");
const Loading = document.getElementById("loading");
const CardEl = document.getElementById("card");

async function fetchProducts() {
    try {
        const responce = await fetch (API_URL);
        const data = await responce.json();

        Loading.style.display = "none";
        PageTitle.textContent = `Barcha mahsulotlar (${data.length} ta)`;
        
       const CardsHTML = data.map((product) => {
            return `
                <div class="product-card">
                    <div>
                        <img  class="product-image" src="${product.image}" alt="${product.title}">
                        <div class="product-category">${product.category}</div>
                        <h2 class="product-title">${product.title}</h2>
                    </div>

                    <div>
                        <div class="product-meta">
                            <span class="product-price">$${product.price}</span>
                            <span class="product-rating">⭐ ${product.rating.rate}</span>
                        </div>
                        <button class="add-to-cart-btn">Savatga qo‘shish</button>
                    </div>
                </div>
            `;
        }).join('');
        CardEl.innerHTML = CardsHTML;
    } catch (error) {
        Loading.textContent = "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring.";
        Loading.style.color = "red";
    }
}
fetchProducts();