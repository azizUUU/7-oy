const image = document.getElementById('dogImage');
const button = document.getElementById('buttonNew');

async function fetchDogImage() {
    try{
        const responce = await fetch("https://dog.ceo/api/breeds/image/random")
        const data = await responce.json()
        image.src = data.message
    } catch (error) {
        console.error("Error fetching dog image:", error)
    }
}

button.addEventListener('click', fetchDogImage)
fetchDogImage()