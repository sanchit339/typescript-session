class Animal{
    public name: string;
    public sound : string;

    constructor(name :string, sound : string){
        this.name = name ;
        this.sound = sound;
    }
}

class Dog extends Animal{
    constructor(name :string , sound : string){
        super(name , sound);
    }

    bark() : void{
        console.log(`Dog ${this.name} : barks like ${this.sound}`)
    }
}

const Tom : Dog = new Dog("Tom" , "Bhau");
Tom.bark()

