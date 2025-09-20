const apiKey = "84f7eb8df42104ad69351d6f982c2ed4";
function getWeather(){
    let city = document.getElementById("city").value.trim();
    if(!city)return alert("Enter Your City:");
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response=>response.json())
    .then(data=>{
        document.getElementById("result").innerHTML=
        data.cod !=200 ?'❌ City Not Found':
        `<h3>${data.name}</h3>
         🌡 ${data.main.temp}°C <br>
         💧 ${data.main.humidity}% <br> 
         🌍 ${data.weather[0].main}`
    })


    
}