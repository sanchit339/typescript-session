async function getWeather() {
  const url =
    "https://api.collectapi.com/weather/getWeather?data.lang=En&data.city=Pune";
  const headers = {
    "content-type": "application/json",
    "authorization": "apikey YOUR_API_KEY",
  };
  const response = await fetch(url, {
    method: "GET",
    headers: headers,
    credentials: "include",
  });
  if (response.ok) {
    const data = await response.json();
    console.log(data);
  }
}

getWeather();
