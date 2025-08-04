// Employee class
class Employee {
    constructor(name, position, salary) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
}

// Manager class that extends Employee
class Manager extends Employee {
    constructor(name, position, salary, department) {
        super(name, position, salary);
        this.department = department;
    }

    // Method to lead the department
    lead() {
        console.log(`${this.name} memimpin departemen ${this.department}`);
    }
}

// Example usage
const employee1 = new Employee("John Doe", "Developer", 5000);
const manager1 = new Manager("Jane Smith", "Manager", 8000, "Engineering");

console.log("Employee:", employee1.name, "-", employee1.position);
console.log("Manager:", manager1.name, "-", manager1.position);

// Calling the lead method
manager1.lead();
