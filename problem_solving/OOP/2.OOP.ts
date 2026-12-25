/**
 * @Question : Write a JavaScript program that creates a class called 'Employee' with properties for name and salary. Include a method to calculate annual salary. Create a subclass called 'Manager' that inherits from the 'Employee' class and adds an additional property for department. Override the annual salary calculation method to include bonuses for managers. Create two instances of the 'Manager' class and calculate their annual salary.
 */

interface Employee{
    name : string,
    salary : number
}

interface Manager extends Employee{
    department : string
}

class Employee{
    constructor(name : string, salary : number){
        this.name = name;
        this.salary = salary;
        console.log(`Name of the Employee: ${name}`);
        console.log(`Monthly Salary: $${salary}`);
    }
    
    calculateAnnualSalary() {
        return this.salary * 12;
    }
}

class Manager extends Employee{
    constructor(name : string, salary : number, department : string){
        super(name, salary);
        this.department = department;
    }
    calculateAnnualSalary(): number {
        const baseSalary = super.calculateAnnualSalary();
        const bonus = 0.2;
        return (bonus * baseSalary) + baseSalary;
    }
}


// Create an instance of the Manager class
const manager1 = new Manager('VGS', 5000, 'RnD');
const annualSalary1 = manager1.calculateAnnualSalary();


// Create another instance of the Manager class
const manager2 = new Manager('SP', 5500, 'CEO');
const annualSalary2 = manager2.calculateAnnualSalary();
