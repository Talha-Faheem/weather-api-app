
async function weather(city) {
    let api = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d55f2322032b6becbfbb25ade3aaad94&units=metric`)
    let data = await api.json();
    console.log(data)
    return (data)
}
document.querySelector(".search").addEventListener("click", async () => {
    let a = document.querySelector(".search-bar")
    console.log(a.value)
    let weatherdata = await weather(a.value)
    let weatherIcon=document.querySelector(".weather-icon")
    if(a.value===""){
        let errormsg=document.createElement("div")
        errormsg.classList.add("errormsg")
        errormsg.classList.add("error")
        errormsg.innerHTML='<i class="fa-solid fa-circle-exclamation"></i> Input is empty write a city name'
        document.querySelector(".errorbox").appendChild(errormsg)

        setTimeout(() => {
            errormsg.remove()
        }, 3000);
    } else if (weatherdata.cod == 200 && a.value!=" ") {
        if (weatherdata.weather[0].main == "Clouds" && weatherdata.main.temp <=35 ) {
            weatherIcon.src = "images/cloudy-cloud.png";
            document.querySelector(".card").style.background="linear-gradient(135deg,#00f1fe,#5b548a)"
            
        } else if (weatherdata.weather[0].main == "Clear" || weatherdata.main.temp >35) {
            weatherIcon.src = "images/sun.png";
            document.querySelector(".card").style.background="linear-gradient(135deg,#e0ff47,#727f12)"
        } else if (weatherdata.weather[0].main == "Rain") {
            weatherIcon.src = "images/rainy-day.png";
            document.querySelector(".card").style.background="linear-gradient(135deg,#00f1fe,#5b548a)"
            
        } else if (weatherdata.weather[0].main == "Drizzle") {
            weatherIcon.src = "images/storm.png";
            document.querySelector(".card").style.background="linear-gradient(135deg,#729edf,#116c6f)"
        } else if (weatherdata.weather[0].main == "Mist") {
            weatherIcon.src = "images/weather.png";
            document.querySelector(".card").style.background="linear-gradient(135deg,#729edf,#116c6f)"
        }


        document.querySelector(".temp").textContent = weatherdata.main.temp + "°C";
        document.querySelector(".humidity").textContent = weatherdata.main.humidity + "%"
        document.querySelector(".Wind").textContent = weatherdata.wind.speed + "km/h"
        document.querySelector(".city").textContent = weatherdata.name
    } else {
        let errormsg=document.createElement("div")
        errormsg.classList.add("errormsg")
        errormsg.innerHTML='<i class="fa-solid fa-circle-exclamation"></i> Invalid City Name'
        document.querySelector(".errorbox").appendChild(errormsg)

        setTimeout(() => {
            errormsg.remove()
        }, 3000);
    }
})