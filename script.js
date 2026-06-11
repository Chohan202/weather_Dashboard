// //ddb73806df24008e7198eecec27cda99
// const cityNames={
//     HYD:"Hyderabad",
//     CHE:"Chennai",
//     DEL:"Delhi",
//     KOL:"Kolkata",
//     MUM:"Mumbai",
//     BAN:"Bengaluru",
//     AHM:"Ahmedabad",
//     PUN:"Pune",
//     BHO:"Bhopal",
//     RAN:"Ranchi"
// };

// let dropdown=document.querySelector("#dropdown");
// let str=""
//     for(let city in cityNames){
//         let newoption=document.createElement("option");
//         newoption.innerText=city
//         newoption.value=city
//         dropdown.append(newoption);
//     }
//     dropdown.addEventListener("change",async ()=>{
//         str=dropdown.value;
//         console.log(str)
//         console.log(cityNames[str]);
//         const fetchstr=`https://api.openweathermap.org/data/2.5/weather?q=${cityNames[str]}&units=metric&appid=ddb73806df24008e7198eecec27cda99`
//         console.log(fetchstr);
//         let response = await fetch(fetchstr);
//         let data=await response.json();
//         console.log(cityNames[str]," ",data.main.temp," ",data.weather[0].description);
//         let name=document.querySelector(".city-name")
//         name.innerText=`Country Name: ${cityNames[str]}`
//         let temp=document.querySelector(".temperature")
//         temp.innerText=`TEMPERATURE : ${data.main.temp}°C`

//         let icon=`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
//         let img= document.querySelector(".top-container .weather-icon")
//         img.src=icon;
//         let wdecrp=document.querySelector(".weather-desc");
//         wdecrp.innerText=`Weather Description: ${data.weather[0].description}`

//     })
const popularCities = ["Hyderabad", "Chennai", "Delhi", "Kolkata", "Mumbai", "Bangalore"];


const cityNames = {
    HYD: "Hyderabad",
    CHE: "Chennai",
    DEL: "Delhi",
    KOL: "Kolkata",
    MUM: "Mumbai",
    BAN: "Bangalore",
    AHM: "Ahmedabad",
    PUN: "Pune"
};

const dropdown = document.querySelector("#dropdown");
 for(let city in cityNames){
        let newoption=document.createElement("option");
        newoption.innerText=city
        newoption.value=city
        dropdown.append(newoption);
    }

// FUNCTION TO FETCH & UPDATE WEATHER
async function updateWeather(cityCode) {
    const city = cityNames[cityCode];

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ddb73806df24008e7198eecec27cda99`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Update DOM
        document.querySelector(".city-name").innerText =
            `City Name: ${data.name}`;

        document.querySelector(".temperature").innerText =
            `TEMPERATURE : ${data.main.temp}°C`;

        document.querySelector(".weather-icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        document.querySelector(".weather-desc").innerText =
            `Weather Description: ${data.weather[0].description}`;

    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

// 🔹 LOAD HYD WEATHER ON PAGE LOAD
updateWeather("HYD");

// 🔹 UPDATE ON DROPDOWN CHANGE
dropdown.addEventListener("change", () => {
    updateWeather(dropdown.value);
});

//const bottomContainer = document.querySelector(".bottom-container");
const bottomContainer = document.querySelector(".bottom-container");
bottomContainer.innerHTML = '<button id="refresh-btn">Refresh</button>'; // clear old cards


// Function to create a card for a city
async function createCityCard(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=ddb73806df24008e7198eecec27cda99`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) return; // skip if API failed

        // Create card div
        const card = document.createElement("div");
        card.classList.add("card");

        // Populate card content
        card.innerHTML = `
            <p class="city-name">City Name: ${data.name}</p>
            <p class="temperature">Temperature: ${data.main.temp}°C</p>
            <img class="weather-icon" src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="icon">
            <p class="weather-desc">Weather: ${data.weather[0].description}</p>
        `;

        // Append card to container
        bottomContainer.appendChild(card);

    } catch (err) {
        console.error("Error fetching weather for", city, err);
    }
}

// Generate all cards
popularCities.forEach(city => {
    createCityCard(city);
});

const refreshBtn = document.getElementById("refresh-btn");

// Reuse your popularCities array and createCityCard function
refreshBtn.addEventListener("click", () => {
    // Clear all cards except the refresh button
    bottomContainer.innerHTML = '<button id="refresh-btn">Refresh</button>';

    // Re-select the new button and attach the event again
    const newRefreshBtn = document.getElementById("refresh-btn");
    newRefreshBtn.addEventListener("click", refreshWeather);

    // Generate all bottom cards again
    popularCities.forEach(city => {
        createCityCard(city);
    });
});

// Optional: separate function for attaching refresh recursively
function refreshWeather() {
    bottomContainer.innerHTML = '<button id="refresh-btn">Refresh</button>';
    const newRefreshBtn = document.getElementById("refresh-btn");
    newRefreshBtn.addEventListener("click", refreshWeather);

    popularCities.forEach(city => createCityCard(city));
}

