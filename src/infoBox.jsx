import { useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox({info}) {
  const INT_URL = "https://images.unsplash.com/photo-1673191898695-8252d409d82c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

  return (
    <div className="InfoBox">
      <h2>Weather - {info.weather}</h2>
      <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={INT_URL}
            title="Weather Image"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Temperature = {info.temp}°C
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Humidity = {info.humidity}%
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Min Temp = {info.tempMin}°C
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Max Temp = {info.tempMax}°C
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              The weather can be described as {info.weather} and feels like {info.feelsLike}°C
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Share</Button>
            <Button size="small">Learn More</Button>
          </CardActions>
        </Card>
      </div>
    </div>
  );
}
