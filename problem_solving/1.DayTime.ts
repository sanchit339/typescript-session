/**
 * @Question link : `https://www.w3resource.com/javascript-exercises/javascript-basic-exercise-1.php`
 */

const date = new Date;
const id = date.getDay();

const weekDay : string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const day : string = weekDay[id - 1];

var hour : number = date.getHours();
const minute: number = date.getMinutes();
const seconds: number = date.getSeconds();

var AmPm : string = (hour >= 12) ? " PM" : " AM";
// convert format
hour = (hour >= 12) ? hour - 12 : hour;

console.log(`Today is : ${day}`);

if (hour === 0 && AmPm === ' PM ') {
    if (minute === 0 && seconds=== 0) {
        hour = 12;
        AmPm = ' Noon';
    } else {
        hour = 12;
        AmPm = ' PM';
    }
}

// Check for special cases when hour is 0
if (hour === 0 && AmPm === ' AM ') {
    if (minute === 0 && seconds=== 0) {
        hour = 12;
        AmPm = ' Midnight';
    } else {
        hour = 12;
        AmPm = ' AM';
    }
}

// Display the current time
console.log("Current Time: " + hour + AmPm + " : " + minute + " : " + seconds); 