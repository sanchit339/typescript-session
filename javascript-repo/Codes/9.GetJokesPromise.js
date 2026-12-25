const Jokes_URL = "https://api.chucknorris.io/jokes/random";

function getJokes() {
  const jokesArr = [];

  return fetch(Jokes_URL)
    .then((data) => data.json())
    .then((data1) => {
      jokesArr.push(data1.value);
      console.log(jokesArr);
    })
    .catch((e) => {
        console.log(e.message);
    })
  return jokesArr
}
getJokes().then((arr) => {
  console.log(arr);
});
