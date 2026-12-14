const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const resultEl = document.getElementById("result");
const mainWrapper = document.getElementById("allElemnts");

form.addEventListener("submit", async function (event) {
    event.preventDefault()
    const newDate = {
        email: email.value,
        phone: phone.value,
        fullname: name.value
    };
    const responce = await fetch("https://6b1940ea024dcaf4a4c203ca.mockapi.io/users",
        {
            method:"POST",
            headers:{"Content-type": "applecation/json"},
            body: JSON.stringify(newDate)
        },
)
const data = await responce.json();
form.reset()

})