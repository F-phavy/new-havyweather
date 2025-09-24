const locationInput = document.querySelector('.main-form');
const cardBody = document.querySelector('.card-body');


locationInput.addEventListener('submit', e => {
  e.preventDefault();
  const city = e.target.querySelector("input").value;
  console.log(city);
  getWeather("zpka_a6237a0b65fa4ef1a271ee2dc8ca3891_2305a72d", city);
});



const getWeather = (apikey, city) => { 
  // Step 1: Search city
  fetch(`https://dataservice.accuweather.com/locations/v1/cities/search?apikey=${apikey}&q=${city}`)
    .then(res => res.json())
    .then(data => {
      if (!data || data.length === 0) {
        cardBody.innerHTML = `<p>City not found!</p>`;
        return;
      }

      const locationKey = data[0].Key; 
      const cityName = data[0].EnglishName;

      // Step 2: Forecast
      return fetch(`https://dataservice.accuweather.com/forecasts/v1/hourly/1hour/${locationKey}?apikey=${apikey}&metric=true`)
        .then(res => res.json())
        .then(forecastData => {
          if (!forecastData || forecastData.length === 0) return;

          console.log("Forecast:", forecastData[0]);

          let iconNumber = forecastData[0].WeatherIcon.toString().padStart(2, '0');
          let iconUrl = `https://www.accuweather.com/images/weathericons/${iconNumber}.svg`;


          let weatherTemplate = `
            <img src="${iconUrl}" alt="${forecastData[0].IconPhrase}">
            <h1 class="card-title weather-info">${forecastData[0].IconPhrase}</h1>
            <h2 class="card-subtitle mb-2 weather-info">${cityName}</h2>
            <h1 class="card-text weather-info">${forecastData[0].Temperature.Value}°C</h1>
          `;
          cardBody.innerHTML = weatherTemplate;
        });
    })
    .catch(err => {
      console.error(err);
      cardBody.innerHTML = `<p>Error fetching weather data.</p>`;
    });
};
