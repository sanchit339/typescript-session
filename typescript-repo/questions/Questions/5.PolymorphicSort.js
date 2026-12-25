function sortObjects(objects) {
    objects.sort(function (a, b) {
        var ageA = typeof a.age === 'number' ? a.age : Number.MAX_VALUE;
        var ageB = typeof b.age === 'number' ? b.age : Number.MAX_VALUE;
        return ageA - ageB;
    });
    return objects;
}
var objects = [
    { name: 'Emp1', age: 30 },
    { name: 'Emp2', age: 25 },
    { name: 'Emp3', age: 40 },
    { name: 'Emp4', age: '20' }
];
console.log(sortObjects(objects));
