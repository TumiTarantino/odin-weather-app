// Base url: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London,UK?unitGroup=metric
// Custom 1-Day query: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/los%20angeles/2026-12-06?unitGroup=metric&key=YOUR_API_KEY&contentType=json

function getToday(){
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(today.getDate()).padStart(2, '0');

    const formattedDate = `${year}-${month}-${day}`; // "2026-12-06"

    return formattedDate;
}

async function getWeather(city){
    const today = getToday();
    let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/${today}?unitGroup=metric`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}


const form = document.querySelector("#weather-query");
const weatherContainer = document.querySelector(".weather-container");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    //Need to check if the form is empty and other error stuff

    const formData = new FormData (form);
    const formCity = formData.get("city");
    const city = getWeather(formCity);
    console.log(city)
    //Call createWeatherCard

})

// Dynamically creates a weather card, i'll create it once i know what data i want to create
//function createWeatherCard(){}

