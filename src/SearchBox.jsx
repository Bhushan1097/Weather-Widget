import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";

export default function SearchBox({updateInfo}) {
    let [city,setCity]=useState("");
    let [error,setError]=useState(false);

    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="52a1f150d2901ceebbb8c0f86ed966bf";
    
    let getWeatherInfo= async ()=>{
        try{
        let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
        let jsonResponse= await response.json();
        console.log(jsonResponse);
        let result={
            city:city,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].main,
        };

        console.log(result);
        return result;
    }catch(err){
        throw err;
    }
    };

    let handleChange= (event)=>{
        setCity(event.target.value);
    }

let handleSubmit = async (event) => {
    try{
    event.preventDefault();  
    console.log(city);
    setCity("");
    let newInfo =await getWeatherInfo();
    updateInfo(newInfo);
    }catch(err){
        setError(true);
    }
}

return (
    <div className='SearchBox'>
        <form  onSubmit={handleSubmit} >
        <br></br>
        <br></br>
        <TextField
        required
        id="city"
        label="City Name"
        variant="outlined"
        value={city}
        onChange={handleChange}
        ></TextField>
        <br></br>
        <br></br>
        <Button variant="contained" type="submit">Search</Button>
        {error && <p style={{color:"red"}}>No such Place Exits"</p>}
        </form>
    </div>
);
}


