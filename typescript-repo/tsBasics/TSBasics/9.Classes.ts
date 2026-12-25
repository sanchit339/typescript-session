class Person {
    private name: string;
  
    public constructor(name: string) {
      this.name = name;
    }
  
    public getName(): string {
      return this.name;
    }
  }
  
  const men = new Person("Jane");
  console.log(men.getName()); // person.name isn't accessible from outside the class since it's private

  
  class Person2 {
    // name is a private member variable
    public constructor(private name: string) {}
    
    public getName(): string {
      return this.name;
    }
  }
  
  const person2 = new Person("Jane");
  console.log(person2.getName());