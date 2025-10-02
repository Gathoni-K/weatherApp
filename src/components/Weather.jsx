/*
Start with the old shortcut of 'rafce' handles our component structure.

*/
import React from 'react'
import { useEffect, useState, useRef } from 'react'
import './Weather.css'
import searchIcon from '../assets/search.png'
import atmosphere from '../assets/atmosphere.png'
import clearSkies from '../assets/clear-skies.png'
import cloudy from '../assets/cloudy.png'
import humidity from '../assets/humidity.png'
import lightShowers from '../assets/lightshowersandsun.png'
import location from '../assets/location.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import thunderstorm from '../assets/thunderstorm.png'
import wind from '../assets/wind.png'

const Weather = () => {

    const inputRef = useRef();
    const [weatherData, setWeatherData] = useState(false);


    const allIcons = {
            "01d" : clearSkies,
            "01n" : clearSkies,
            "02d" : cloudy,
            "02n" : cloudy,
            "03d" : cloudy,
            "04d" : lightShowers,
            "04n" : lightShowers,
            "09d" : rain,
            "09n" : rain,
            "10d" : rain,
            "10n" : rain,
            "13d" : snow,
            "13n" : snow,
        }
    const search = async (city)=> {
        if(city === ""){
            alert("Enter city name!")
            return;
        }
        /* the above if statement is used to check if our input field is empty */
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
            const response = await fetch(url);
            //so what this one does is that it creates a response variable that will await the fetching ouf data from our url.
            const data = await response.json();
            //what this one does, converts our data that was in JSON format into a JS object.

            if(!response.ok){
                alert(data.message);
                //this is our API's error message format
                return;
            }
            /*
            So this if statement works like so, if the user input the incorrect city name, then
            an alert is shown telling the user that the city was not found. */
            console.log(data);
            const icon = allIcons[data.weather[0].icon] || clearSkies;
            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                //this will ensure that we only return integers, our temp is also converted
                //to degrees celcius because of how we built our url above.
                location: data.name,
                icon: icon,
                //this will give us the c=icon id, so compare the condition codes at the official site with 
                //whichever code you have gotten
            })
        } catch(error) {
            setWeatherData(false);
            console.error("Error during data fetching")
        }
        
    }
    console.log('🔑 API Key from env:', import.meta.env.VITE_APP_ID);
    console.log('📏 Key length:', import.meta.env.VITE_APP_ID?.length);
    /*
    The block of code above is used to call our API key.
    -SO what we're doing is that we are creating an asynchronous function that will accept
    the 'city' name as a parameter.
    -We then construct our url, in line 24 above, the api key is imported as shown above.
    */

    useEffect(()=> {
        search("Nairobi");       
    }, [])
    /*
    What this block of code does is that it calls our function whenever our 
    component gets loaded.
    our parameters are an arrow function and a dependency array.
    in our arrow function, declare a function that we are to provide our city name
    Tells React:
    'When this weather component loads for the first time, automatically fetch and display Nairobi's weather data' 
    */
    return (
    <div className="weather">
        <div className="searchBar">
            <input type="text" placeholder="Search" ref={inputRef}/>
            <img src={searchIcon} alt="" onClick={()=> search(inputRef.current.value)} />
        </div>
        {weatherData?<>
          <img src={weatherData.icon} alt="" className="weatherIcon"/>
        <p className="temp">{weatherData.temperature}℃</p>
        <p className="location">{weatherData.location}</p>
        <div className="weatherData">   
            <div className="col">
                <img src={humidity} alt="" />
                <div>
                    <p>{weatherData.humidity}</p>
                    <span>Humidity</span>
                </div>
            </div>
            <div className="col">
                <img src={wind} alt="" />
                <div>
                    <p>{weatherData.windSpeed}km/h</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
        
        </>:<></>}
        /*
        So how this works is that, if thw weatherData is true, if there is no error during fetching,
        then all the weather data is shown, otherwise, we get an empty fragment meaning it will only diplay the input
         */
    </div>
    )
}

export default Weather
