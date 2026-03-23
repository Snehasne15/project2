async function getWeather(){

let city = document.getElementById("city").value;

if(city === ""){
document.getElementById("result").innerText = "Please enter a city name";
return;
}

let apiKey = "7c22d523091b38690bcc85d4ab3b4e8b";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

let response = await fetch(url);

let data = await response.json();

if(data.cod !== 200){
document.getElementById("result").innerText = data.message;
return;
}

document.getElementById("result").innerText =
"Temperature in ${data.name}: ${data.main.temp} °C";

}
catch(error){

document.getElementById("result").innerText =
"Error fetching weather data";

}

}
