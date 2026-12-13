const form = document.querySelector("#form");

function onFormSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    const dataObject = Object.fromEntries(data.entries());
    dataObject.faveDrink = data.getAll("faveDrink");
    dataObject.favoriteSeason = data.getAll("favoriteSeason");
    console.log(dataObject);

    let story = `${dataObject.yell}...!, ${dataObject.firstName} is a ${dataObject.zodiacSign}, ${dataObject.pronouns} is ${dataObject.zipCode} year old ${dataObject.favColor} ${dataObject.gender} who bathes in ${dataObject.faveDrink} ${dataObject.phone} times, whenever ${dataObject.pronouns} goes to ${dataObject.city} during the ${dataObject.favoriteSeason}. ${dataObject.pronouns} has ${dataObject.age} cats in ${dataObject.state}.`;

    document.querySelector("#madLib").textContent = story;

    form.classList.add("hide-form");
    document.querySelector("#thankYou").classList.add("show-message");
}

form.addEventListener("submit", onFormSubmit);