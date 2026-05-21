const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/', async (req, res) => {
  const { origin, destination, mode = 'walking' } = req.body;
  
  try {
    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/directions/json',
      {
        params: {
          origin,
          destination,
          mode,
          key: process.env.GOOGLE_MAPS_API_KEY
        }
      }
    );

    const steps = response.data.routes[0].legs[0].steps
      .map(step => step.html_instructions.replace(/<[^>]*>/g, ''))
      .join('. Then ');

    res.json({ directions: steps });

  } catch (error) {
    res.json({ directions: 'Sorry I could not find directions right now. Please try again.' });
  }
});

app.listen(3000, () => console.log('AVA Navigation running'))
