const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

const resultDiv = document.getElementById('result');
const cityNameDiv = document.getElementById('cityName');
const tempDiv = document.getElementById('temp');
const conditionDiv = document.getElementById('condition');
const errorDiv = document.getElementById('error');

searchBtn.addEventListener('click', () =>{
    const city = cityInput.value.trim();
    if(!city){
        showError('Please enter a city name');
        return;
    }

getWeather(city);

});

async function getWeather(city) {
    try{
        errorDiv.textContent = '';
        resultDiv.classList.add('hidden');

        // Public API without API key
        const url = `https://wttr.in/${city}?format=j1`;

        const response = await fetch(url);
        if(!response.ok) throw new console.error('Unable to fetch weather.');

        const data = await response.json();

        // Parse JSON
        const weather = data.current_condition[0];

        cityNameDiv.textContent = city;
        tempDiv.textContent = weather.temp_C;
        conditionDiv.textContent = weather.weatherDesc[0].value;

        resultDiv.classList.remove('hidden');
    }
    catch (error) {
        showError('City not found or network error.');
    }
}

function showError(msg){
    errorDiv.textContent = msg;
}