// Base url: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/London,UK?unitGroup=metric
// Custom 1-Day Metric(Cel, km)query: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/los%20angeles/2026-12-06?unitGroup=metric&key=YOUR_API_KEY&contentType=json
// Custom 1-Day US(Farh, miles) query: https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/los%20angeles/2026-12-06?unitGroup=us&key=YOUR_API_KEY&contentType=json

//The card will only show the today weather conditions, for now

//Global variables

//This will be used in a button later on
let isCelsius = true;
const form = document.querySelector("#weather-query");
const weatherContainer = document.querySelector(".weather-container");
const tempToggleButton = document.querySelector(".temp-toggle-button");


let urlData = null;
//Maybe data should be in the global state? nah i think not

//Helper Functions
function convertCtoF(temp){
    return ((temp * 9/5) + 32).toFixed(0);
}
function convertFtoC(temp){
    return ((temp - 32) * 5/9).toFixed(0);
}
function displayTemp(temp){
    return isCelsius ? temp.toFixed(0) : convertCtoF(temp);
}
function toogleTemp(){
    isCelsius = !isCelsius;
    if(isCelsius){
        tempToggleButton.textContent = "℃";
    }
    else{
        tempToggleButton.textContent = "℉";
    }

    if(urlData){
        createWeatherCard(urlData);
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
    const location = encodeURIComponent(city);
    //So we will just get the cel data always and calc fahr elsewhere
    let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${today}?unitGroup=metric`;
    const response = await fetch(url);

    if(!response.ok){
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    urlData = data;
    return data;
}

function processJSON(data){
    const day = data.days[0];

    return {
        conditions: day.conditions,
        address: data.address,
        temp: day.temp,
        tempMin: day.tempmin,
        tempMax: day.tempmax,
        rainProbability: day.precipprob,
    };
}

function updateBackground(conditions) {
    document.body.className = "";

    const weather = conditions.toLowerCase();

    if (weather.includes("rain")) {
        document.body.classList.add("rainy");
    }
    else if (weather.includes("cloud")) {
        document.body.classList.add("cloudy");
    }
    else if (weather.includes("snow")) {
        document.body.classList.add("snowy");
    }
    else {
        document.body.classList.add("sunny");
    }
}

//Start of 'main'

tempToggleButton.addEventListener("click",toogleTemp);
tempToggleButton.textContent = "℃";

//This needs to be async since it wont wait for getWeather
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    //Need to check if the form is empty and other error stuff

    const formData = new FormData (form);
    const formCity = formData.get("city").trim();

    try{
        //Resolves promises since it awaits 
        const city = await getWeather(formCity);
        //console.log(city)
        urlData = processJSON(city);
        console.log(urlData);
        updateBackground(urlData.conditions);
        //Call createWeatherCard(city)
        createWeatherCard(urlData);
    } catch(error){
        console.log(`Error: ${error}`);
        urlData = null;
        weatherContainer.textContent = "Cannot get the weather data";
    }

})

// Dynamically creates a weather card, i'll create it once i know what data i want to create
function createWeatherCard(city){
    weatherContainer.replaceChildren();

    const conditionsIcon = document.createElement("div");
    conditionsIcon.classList.add("icon");
    conditionsIcon.textContent = `Conditions are ${city.conditions}`

    
    const address = document.createElement("div");
    address.classList.add("address");
    address.textContent = `Location: ${city.address}`;

    const temp = document.createElement("div");
    temp.classList.add("temp");
    temp.textContent = `Temp: ${displayTemp(city.temp)} °${isCelsius ? "C" : "F"}`;

    const tempMin = document.createElement("div");
    tempMin.classList.add("temp-min");
    tempMin.textContent = `Lowest Temp: ${displayTemp(city.tempMin)} °${isCelsius ? "C" : "F"}`;

    const tempMax = document.createElement("div");
    tempMax.classList.add("temp-max");
    tempMax.textContent = `Highest Temp: ${displayTemp(city.tempMax)} °${isCelsius ? "C" : "F"}`;


    //This is probably a percentage
    const rainProbability = document.createElement("div");
    rainProbability.classList.add("rain-probability");
    rainProbability.textContent = `Rain Probability: ${city.rainProbability}%`

    weatherContainer.append(conditionsIcon,address,temp,tempMin,tempMax,rainProbability);
}

