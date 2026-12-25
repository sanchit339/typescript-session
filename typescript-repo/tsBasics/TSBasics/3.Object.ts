const car: { type: string, model: string, year: number } = {
    type: "Toyota",
    model: "Corolla",
    year: 2009
};


const Truck: { type: string, mileage?: number } = { // no error
    type: "Toyota"
};
Truck.mileage = 2000;
car ? delete car['type'] : "no Car";
console.log(car);
