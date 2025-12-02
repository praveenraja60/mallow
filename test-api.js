// Test script to verify reqres.in API
fetch('https://reqres.in/api/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'eve.holt@reqres.in',
    password: 'cityslicka'
  })
})
.then(response => response.json())
.then(data => console.log('Success:', data))
.catch(error => console.error('Error:', error));