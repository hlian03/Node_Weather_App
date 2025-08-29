const path = require('path') // Built-in Node module to work with file and folder paths
const express = require('express') // Import Express framework to create the server
const hbs = require('hbs') // Import Handlebars for dynamic HTML templates
const geocode = require('./utils/geocode') // Import your geocode utility
const forecast = require('./utils/forecast') // Import your forecast utility

const app = express() // Create an Express application
const port = process.env.PORT || 3000 // Use environment port or 3000 if running locally

// Define paths for Express configuration
const publicDirectoryPath = path.join(__dirname, '../public') // Path for static files
const viewsPath = path.join(__dirname, '../templates/views') // Path for Handlebars views
const partialsPath = path.join(__dirname, '../templates/partials') // Path for Handlebars partial templates

// Setup Handlebars engine and views location
app.set('view engine', 'hbs') // Set Handlebars as the template engine
app.set('views', viewsPath) // Tell Express where to find the views
hbs.registerPartials(partialsPath) // Register partial templates (reusable pieces of HTML)

// Setup static directory to serve (like CSS, images, JS files)
app.use(express.static(publicDirectoryPath))

// Root route: render index.hbs
app.get('', (req, res) => {
    res.render('index', {
        title: 'Weather', // Title for page
        name: 'Helena Lian' // Name to display
    })
})

// About page route
app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Me',
        name: 'Helena Lian'
    })
})

// Help page route
app.get('/help', (req, res) => {
    res.render('help', {
        helpText: 'This is some helpful text.',
        title: 'Help',
        name: 'Helena Lian'
    })
})

// Weather route: returns weather info as JSON
app.get('/weather', (req, res) => {
    if (!req.query.address) { // Check if address query is provided
        return res.send({
            error: 'You must provide an address!'
        })
    }

    // Call geocode to get coordinates for the address
    geocode(req.query.address, (error, { latitude, longitude, location } = {}) => {
        if (error) { // Handle error from geocode
            return res.send({ error })
        }

        // Call forecast to get weather using coordinates
        forecast(latitude, longitude, (error, forecastData) => {
            if (error) { // Handle error from forecast
                return res.send({ error })
            }

            // Send weather info as JSON
            res.send({
                forecast: forecastData,
                location,
                address: req.query.address
            })
        })
    })
})

// Example products route
app.get('/products', (req, res) => {
    if (!req.query.search) { // Check if search query is provided
        return res.send({
            error: 'You must provide a search term'
        })
    }

    console.log(req.query.search) // Log search term
    res.send({
        products: [] // Empty array as example
    })
})

// 404 page for help articles that don't exist
app.get('/help/*', (req, res) => {
    res.render('404', {
        title: '404',
        name: 'Helena Lian',
        errorMessage: 'Help article not found.'
    })
})

// 404 page for all other routes that don't exist
app.get('*', (req, res) => {
    res.render('404', {
        title: '404',
        name: 'Helena Lian',
        errorMessage: 'Page not found.'
    })
})

// Start the server
app.listen(port, () => {
    console.log('Server is up on port ' + port) // Log message when server starts
})
