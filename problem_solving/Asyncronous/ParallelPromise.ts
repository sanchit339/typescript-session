/**
 * @Question : Write a JavaScript function that takes an array of URLs and downloads the contents of each URL in parallel using Promises.
 * @param URL_Arr 
 * @returns 
 */

function getData(URL_Arr : string[]){
    const promises = URL_Arr.map((url) => {
        return new Promise((res, rej) => {
            fetch(url) 
                .then((res) => {
                    if(!res.ok){
                        throw new Error("Theres error in the URL");
                    }
                    return res.text();
                })
                .then((data) => res(data))
                .catch((err) => rej(err));
        })
    })
    return Promise.all(promises);
}
  const urls = [
    'https://jsonplaceholder.typicode.com/posts/1',
    'https://jsonplaceholder.typicode.com/posts/2',
    'https://jsonplaceholder.typicode.com/posts/3'
  ];
  
  getData(urls)
    .then(contents => {
      console.log('Downloaded contents:', contents);
    })
    .catch(error => {
      console.log('Error:', error.message);
    });
  