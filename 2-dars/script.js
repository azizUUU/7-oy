let text = `[
  {
    "id": 1,
    "name": "Leanne Graham",
    "email": "Sincere@april.biz",
    "address": { "city": "Gwenborough" },
    "company": { "name": "Romaguera-Crona" }
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "email": "Shanna@melissa.tv",
    "address": { "city": "Wisokyburgh" },
    "company": { "name": "Deckow-Crist" }
  },
  {
    "id": 3,
    "name": "Clementine Bauch",
    "email": "Nathan@yesenia.net",
    "address": { "city": "McKenziehaven" },
    "company": { "name": "Romaguera-Jacobson" }
  }
]`;

const cards = document.querySelector("#cards")

let users = JSON.parse(text);

users.forEach((card) => {
    cards.innerHTML += `
    <div class="card">
    <h2>${card.name}</h2>
    <p>${card.email}</p>
    <p>${card.company.name}</p>
    <p>${card.address.city}</p>
    </div>
    `
});