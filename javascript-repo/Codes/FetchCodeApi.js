// const apiKey = 'YOUR_API_KEY'; // Replace with your actual API key

fetch('https://api.api-ninjas.com/v1/chucknorris')
.then(response => {
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
})
.then(data => {
  console.log(data.joke); // Output the Chuck Norris joke
})
.catch(error => {
  console.error('Error:', error);
});
