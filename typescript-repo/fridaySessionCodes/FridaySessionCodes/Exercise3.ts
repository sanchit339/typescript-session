interface Details {
    name: string;
    salary: number;
}

interface Employee1 {
    employee: Details[];
}

const EmployeeDetails: Employee1 = {
    employee: [
        { name: "Alice", salary: 50000 },
        { name: "Bob", salary: 60000 },
        { name: "Charlie", salary: 75000 }
    ]
};

console.log(EmployeeDetails);
