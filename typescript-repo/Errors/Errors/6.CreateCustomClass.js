  class MyNewErrorClass extends Error{
    constructor(message){
        super(message);
    }

    specific() {
        return this.message;
    }
  }


try{
    throw new MyNewErrorClass("Hello World error");
}
catch(error){
    console.log(error.specific());
}