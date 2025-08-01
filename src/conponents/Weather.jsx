import React, { useEffect } from 'react';
import './Weather.css'
import { useState,useRef } from 'react';
import search_icon from '../assets/icons8-search-24.png';
import clear_icon from '../assets/clear.png'
import humidity from '../assets/humidity.png'
import wind from '../assets/Wind.png'

const weather = () => {

   const [weatherData, setWeatherData] = useState(false);
const inputRef = useRef(null);

const getWeatherData = async (City) => {

    if(City ==""){
        setWeatherData(false);
        alert("Please Enter a city Name")
        return;
        
    }

  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_APP_ID}&q=${City}`;
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    setWeatherData({
      humidity: data.current.humidity,
      wind: data.current.wind_kph,
      location: data.location.name,
      country: data.location.country,
      condition: data.current.condition.text,
      condition_icon: data.current.condition.icon,
      temperature: data.current.temp_c,
      feels_like: data.current.feelslike_c,
    });

  } catch (error) {
    console.error('Fetch error:', error);
  }
};

useEffect(() => {
  getWeatherData('Dhaka');
}, []);




    return (
        <div className='weather'>
             
             <div className='search-bar'>
                <input ref={inputRef} type="text"  placeholder='Search for a City'  />
                <img src={search_icon} alt="Search" onClick={()=> {getWeatherData(inputRef.current.value)}} />

             </div>

{weatherData ? <>


  {/* wether info imag */}

        <img src={weatherData.condition_icon} alt="condition" className='weather-icon' />

        <p className='temperature'>{weatherData.temperature}°C</p>
        <p className='location'>{weatherData.location}, {weatherData.country}</p>
        <p className='condition'>{weatherData.condition}</p>
        <p className='feels-like'>Feels Like {weatherData.feels_like}°C</p>

        <div className='footer'>

            <div className='weather-data'>
            <div className='col'>
              <img src={humidity} alt="" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
        </div>


        <div className='weather-data'>
            <div className='col'>
              <img src={wind} alt="" />
              <div>
                <p>{weatherData.wind} Kph</p>
                <span>Wind speed</span>
              </div>
            </div>
        </div>
        </div>


</> : <>

<p className='loading'>Loading...</p>

</>}


      
        </div>
    );
};

export default weather;