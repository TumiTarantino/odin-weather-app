// Base url: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London,UK?unitGroup=metric
// Custom 1-Day Metric(Cel, km)query: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/los%20angeles/2026-12-06?unitGroup=metric&key=YOUR_API_KEY&contentType=json
// Custom 1-Day US(Farh, miles) query: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/los%20angeles/2026-12-06?unitGroup=us&key=YOUR_API_KEY&contentType=json

//The card will only show the today weather conditions, for now

//This will be used in a button later on
let isCelsius = true;
const form = document.querySelector("#weather-query");
const weatherContainer = document.querySelector(".weather-container");
const tempToggleButton = document.querySelector(".temp-toggle-button");


//Helper Functions
function toogleTemp(){
    isCelsius = !isCelsius;
    if(isCelsius){
        tempToggleButton.textContent = "℃";
    }
    else{
        tempToggleButton.textContent = "℉";
    }
}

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
    if(!isCelsius){
        url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/${today}?unitGroup=us`
    }
    const response = await fetch(url);
    const data = await response.json();
    return data;
}


//Start of 'main'

tempToggleButton.addEventListener("click",toogleTemp);
//Dont judge, it gets the job done
toogleTemp();
toogleTemp();
//This needs to be async since it wont wait for getWeather
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    //Need to check if the form is empty and other error stuff

    const formData = new FormData (form);
    const formCity = formData.get("city");

    try{
        //Resolves promises since it awaits 
        const city = await getWeather(formCity);
        console.log(city)
        //Call createWeatherCard(city)
        createWeatherCard(city);
    } catch(error){
        console.log(`Error: ${error}`);
    }

})

// Dynamically creates a weather card, i'll create it once i know what data i want to create
function createWeatherCard(city){
    weatherContainer.replaceChildren("");

    const conditionsIcon = document.createElement("div");
    conditionsIcon.classList.add("icon");
    conditionsIcon.textContent = `Conditions are ${city.days[0].conditions}`

    
    const address = document.createElement("div");
    address.classList.add("address");
    address.textContent = `Location: ${city.address}`;

    const temp = document.createElement("div");
    temp.classList.add("temp");
    temp.textContent = `Temp: ${city.days[0].temp}`;

    const tempMin = document.createElement("div");
    tempMin.classList.add("temp-min");
    tempMin.textContent = `Lowest Temp: ${city.days[0].tempmin}`;

    const tempMax = document.createElement("div");
    tempMax.classList.add("temp-max");
    tempMax.textContent = `Highest Temp: ${city.days[0].tempmax}`;

    //This is probably a percentage
    const rainProbability = document.createElement("div");
    rainProbability.classList.add("rain-probability");
    rainProbability.textContent = `Rain: ${city.days[0].precipprob}`

    weatherContainer.append(conditionsIcon,address,temp,tempMin,tempMax,rainProbability);
}

