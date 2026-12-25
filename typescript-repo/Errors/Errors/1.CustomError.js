/**
 * @Basic Error Throw
 */

const TeenPerson = {
    name : "Jay",
    age : 21
}

function driving(person){
    if(person.age < 18){
        throw new Error(`hey ${person.age} you hould not drive`)
    }
    console.log(`${person.age} is Driving`);
}


// handling the error
try{
    driving(TeenPerson);
}
catch(e){
    console.log('Something went wrong!');
    console.log(e);
}