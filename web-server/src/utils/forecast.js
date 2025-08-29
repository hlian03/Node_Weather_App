const request = require('request') // Load the 'request' library so we can make HTTP requests (talk to APIs)

// A function to get the weather forecast
// It needs a latitude (number), longitude (number), and a callback function
const forecast = (latitude, longitude, callback) => {
    // The URL to call weather stack API, using the coordinates we pass in
    const url = "http://api.weatherstack.com/current?access_key=e84129bc20b99e3b1452c36379b4e3ff&query=" +
    latitude +
    "," +
    longitude +
    "&units=f" 

    // Make the HTTP request
    request({ url, json: true }, (error, { body }) => {
        if (error) {
            // If there is a low-level error (like no internet), call the callback with an error message
            callback('Unable to connect to weather service!', undefined)
        } else if (body.error) {
            // If the API sends back an error (like bad coordinates), handle it here
            callback('Unable to find location', undefined)
        } else {
            // If everything worked, call the callback with the forecast data
            // body.daily.data[0].summary → gives the daily weather summary
            // body.currently.temperature → gives the current temperature
            // body.currently.precipProbability → gives the chance of rain
            callback(undefined, body.daily.data[0].summary + ' It is currently ' + body.currently.temperature + ' degress out. There is a ' + body.currently.precipProbability + '% chance of rain.')
        }
    })
}

// Export the function so other files can use it
module.exports = forecast