import { useState } from 'react';
import React from 'react';
import './App.css';
import { APIURL, callAPI } from './lib';

const App = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const IMGURL = import.meta.env.BASE_URL;

  function getData() {
    setError("");
    setData(null);

    if (city.trim() === "") {
      setError("enter the name of city");
      return;
    }

    setIsLoading(true);
    const URL = APIURL(city);
    callAPI("GET", URL, "", loadData);
  }

  function loadData(res) {
    setData(res);
    setIsLoading(false);
  }

  return (
    <div className='app'>
      <div className='header'>
        <img src={IMGURL + 'weather-forecast.png'} alt='' />
        Weather App
      </div>

      <div className='section'>
        <div className='inputdiv'>
          <input
            type='text'
            placeholder='Enter city name'
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          {/* ✅ fixed button click */}
          <button onClick={getData}>Get Weather</button>
        </div>

        <div className='errMsg'>{error}</div>

        {data && (
          <div className='weatherInfo'>
            <img
              src={
                "https://openweathermap.org/img/wn/" +
                data.weather[0].icon +
                "@4x.png"
              }
              alt=''
            />
            <div>
              <h3>{data.name}</h3>
              <h1>{data.main.temp}°C</h1>
            </div>
            <div>
              <p>
                <span>Condition </span>
                <span>{data.weather[0].description}</span>
              </p>
              <p>
                <span>Humidity</span>
                <span>{data.main.humidity}%</span>
              </p>
              <p>
                <span>Wind Speed</span>
                <span>{data.wind.speed} m/s</span>
              </p>
            </div>
          </div>
        )}
      </div>

      <div className='footer'>
        All rights reserved ro_z_yashwanth @2026
      </div>

      {isLoading && (
        <div className='progress'>
          <img src={IMGURL + 'loading.gif'} alt='loading...' />
        </div>
      )}
    </div>
  );
};

export default App;
