const p1 = new Promise((resolve , reject) => {
    setTimeout(() => reject("P1 Success"))
} , 3000);

const p2 = new Promise((resolve , reject) => {
    setTimeout(() => reject("P2 Success"))
} , 3000);

const p3 = new Promise((resolve , reject) => {
    setTimeout(() => reject("P3 Success"))
} , 3000);

Promise.race([p1 , p2 , p3])
    .then((res) => {
        res.forEach((data) => {
            console.log(data.reason);
        })
    })
    .catch((err) => {
        console.error(err);
    })