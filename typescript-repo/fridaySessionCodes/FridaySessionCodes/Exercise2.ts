interface Address {
    street: string;
    city: string;
    zip: string;
}

interface Person1 {
    name: string;
    age: number;
    address: Address;
}

let JohnDoe : Person1 = {
    name : "John Doe",
    age : 20 ,
    address : {
        street : "Pune svj nagar",
        city : "Pune" ,
        zip : "12345"
    }
};


