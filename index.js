function getData(){
    let input=document.getElementById("input");
    showWeather(input.value)
}

async function showWeather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'b260c826cdmsh343a0050eae6b8bp19eec8jsn1ba8b76f850c',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        if(!response.ok){
            throw new Error("Something happend");   
        }
        const result = await response.json();
        getWeather(result)
    } catch (error) {
        console.log(error);
    }
}

function getWeather(data){
    let div=document.getElementById("main");

    div.style.display = "inline-block";  // 👈 SHOW MAIN BOX AFTER CLICK

    div.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png"/>
        <h2>${data.main.temp}°C</h2>
        <p>${data.weather[0].description}</p>
    `;
}

