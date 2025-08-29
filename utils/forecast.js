const request = require("request"); // Import 'request' module to make HTTP calls

// Define forecast function with latitude, longitude, and callback as parameters
const forecast = (latitude, longitude, callback) => {
  // Construct the URL for the Weatherstack API with API key, coordinates, and units
  const url = "http://api.weatherstack.com/current?access_key=e84129bc20b99e3b1452c36379b4e3ff&query=" +
    latitude +
    "," +
    longitude +
    "&units=f"

  // Make an HTTP request to the weather API
  request({ url, json: true }, (error, { body }) => {
    if (error) { 
      // If low-level error (like no internet or DNS issue), send error message
      callback("Unable to connect to weather service!", undefined);
    } else if (body.error) { 
      // If API returns an error (e.g., invalid coordinates), handle gracefully
      callback("Unable to find location", undefined);
    } else {
      // If request is successful, pass weather data to callback
      // NOTE: This line mixes properties from Dark Sky API (daily/summary/currently) 
      // with Weatherstack API, so it may not work as expected
      callback(
        undefined, 
        body.daily.data[0].summary + 
        ' It is currently ' + body.currently.temperature + 
        ' degress out. There is a ' + body.currently.precipProbability + '% chance of rain.'
      )
    }
  })
}

// Export forecast function so it can be used in other files
module.exports = forecast