const request = require("request"); // Import the 'request' library to make HTTP requests

const geocode = (address, callback) => { // Define geocode function with an address and a callback
    const url = 'https://api.mapbox.com/geocoding/v5/mapbox.places/' + address + '.json?access_token=pk.eyJ1IjoiYW5kcmV3bWVhZDEiLCJhIjoiY2pvOG8ybW90MDFhazNxcnJ4OTYydzJlOSJ9.njY7HvaalLEVhEOIghPTlw&limit=1'
 +  // Store the API request URL for Mapbox
    // Insert the user-provided address into the API request
    
    request({ url, json: true }, (error, { body }) => { // Send HTTP request & automatically parse JSON response
        if (error) { 
            callback('Unable to connect to location services!', undefined) // Handle network connection error
        } else if (body.features.length === 0) { 
            callback('Unable to find location. Try another search.', undefined) // Handle case where no results found
        } else { 
            callback(undefined, { // Return extracted coordinates and location if successful
                latitude: body.features[0].center[1], // Latitude is the 2nd element in 'center' array
                longitude: body.features[0].center[0], // Longitude is the 1st element in 'center' array
                location: body.features[0].place_name // Human-readable location name
            })
        }
    })
}

module.exports = geocode // Export the function so it can be used in other files

