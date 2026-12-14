const form = document.getElementById("form")
const name = document.getElementById("name")
const email = document.getElementById("email")
const phone = document.getElementById("phone")
const mainWrapper = document.getElementById("AllElement")

const API_URL = "https://6b1940ea024dcaf4a4c203ca.mockapi.io/users";

form.addEventListener("submit", async function (e) {
    e.preventDefault();
    const NewData = {
        fullName: name.value,
        email: email.value,
        phone: phone.value
    };
})
try {
    await fetch(API_URL,
        {
            method: "POST",
            headers: {"Content type": "application/json"},
            body: JSON.stringify(NewData)
        }
    )
    form.reset();
    getUsers();
} catch (error) {
    console.log(error);
}
async function getUsers() {
    try {
        const responce = await fetch(API_URL);
        const data = await responce.json();
        const cardlarHTMl = data.map((user) => `
        <div class = "card">
        <h3>$(user.fullName)</h3>
        <h3>$(user.email)</h3>
        <p>$(user.phone)</p>
        <button onclick = "updateUser('$(user.id)','$(user.fullName)', '$(user.email)"></button>
        <button onclick = "deleteUser('$(user.id)')">DELETE</button>
        </div>
        `).join("");
        mainWrapper.innerHTML = cardlarHTMl;
    } catch (error) {
        console.log(error);
    }
}
