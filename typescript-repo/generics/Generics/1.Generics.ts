function GenericFunction<A , B>(arg1 : A , arg2 : B){
    return (`first is : ${arg1} and second is ${arg2} `)
}


const ans = GenericFunction<string , number>(" hello" , 45)

console.log(ans);

type Wrapped<T> = {value : T};
const wrappedValue : Wrapped<string> = {value : "This is String type"}


//  for the class the generic will define the return type and the variable type

class NamedValue<T = string> {
    private _value: T | undefined;
  
    constructor(private name: string) {}
  
    public setValue(value: T) {
      this._value = value;
    }
  
    public getValue(): T | undefined {
      return this._value;
    }
  
    public toString(): string {
      return `${this.name}: ${this._value}`;
    }
  }
  
  let value = new NamedValue('myNumber');
  value.setValue('myValue');
  console.log(value.toString()); // myNumber: myValue