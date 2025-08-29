const weatherForm = document.querySelector('form') // Find the form element on the page
const search = document.querySelector('input') // Find the input box where user types a location
const messageOne = document.querySelector('#message-1') // Find first message area (to show errors or location)
const messageTwo = document.querySelector('#message-2') // Find second message area (to show forecast)

// Listen for the form being submitted
weatherForm.addEventListener('submit', (e) => {
    e.preventDefault() // Stop the page from refreshing when the form is submitted

    const location = search.value // Get the text typed in the input box

    messageOne.textContent = 'Loading...' // Show "Loading..." while waiting for the server
    messageTwo.textContent = '' // Clear any previous forecast message

    // Send a request to the server at /weather with the location as a query
    fetch('/weather?address=' + location).then((response) => {
        response.json().then((data) => { // Convert server response into a JavaScript object
            if (data.error) { 
                messageOne.textContent = data.error // If server sends an error, show it
            } else {
                messageOne.textContent = data.location // Show the location name
                messageTwo.textContent = data.forecast // Show the forecast information
            }
        })
    })
})