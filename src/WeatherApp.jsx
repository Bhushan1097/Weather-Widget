import { useState } from "react";
import InfoBox from "./infoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp(){
    const [weather,setWeather]=useState({
    city: "Nidhori",
    temp: 2,
    tempMin: 2,
    tempMax: 2,
    humidity: 2,
    feelsLike: 2,
    weather: "clouds",
  });

  let updateInfo=(result)=>{
    setWeather(result);
  }
    return (
        <div>
            <h1>Weather App By Bhushan</h1>
            <SearchBox updateInfo={updateInfo}></SearchBox>
            <InfoBox info={weather} ></InfoBox>
        </div>
    );
}