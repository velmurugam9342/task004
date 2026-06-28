// ============================
// Weather Dashboard
// ============================

// Replace with your OpenWeatherMap API Key
const API_KEY = "a1b2c3d4e5f67890123456789abcdef0";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const weatherBox = document.getElementById("weather");
const errorBox = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feels = document.getElementById("feels");
const visibility = document.getElementById("visibility");
const icon = document.getElementById("icon");

const historyList = document.getElementById("historyList");

let history =
JSON.parse(localStorage.getItem("history")) || [];

renderHistory();

searchBtn.addEventListener("click", () => {

const city = cityInput.value.trim();

if(city !== ""){
getWeather(city);
}

});

cityInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){
searchBtn.click();
}

});

async function getWeather(city){

loading.style.display="block";
weatherBox.style.display="none";
errorBox.style.display="none";

try{

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

cityName.textContent =
`${data.name}, ${data.sys.country}`;

temp.textContent =
`${Math.round(data.main.temp)} °C`;

desc.textContent =
data.weather[0].description;

humidity.textContent =
data.main.humidity + "%";

wind.textContent =
data.wind.speed + " m/s";

feels.textContent =
Math.round(data.main.feels_like) + " °C";

visibility.textContent =
(data.visibility/1000).toFixed(1)+" km";

icon.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

weatherBox.style.display="block";

saveHistory(city);

}catch(error){

errorBox.style.display="block";
errorBox.innerHTML=error.message;

}

loading.style.display="none";

}

function saveHistory(city){

history = history.filter(item=>item!==city);

history.unshift(city);

if(history.length>5){
history.pop();
}

localStorage.setItem(
"history",
JSON.stringify(history)
);

renderHistory();

}

function renderHistory(){

historyList.innerHTML="";

history.forEach(city=>{

const li=document.createElement("li");

li.textContent=city;

li.addEventListener("click",()=>{

cityInput.value=city;
getWeather(city);

});

historyList.appendChild(li);

});

}

// Default City
getWeather("Coimbatore");