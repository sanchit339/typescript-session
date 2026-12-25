interface Lengthwise {
    length: number;
  }

// perviouslydueto the Type we cannot get features
function loggingIdentity<Type extends Lengthwise>(arg: Type): Type {
    console.log(arg.length); // Now we know it has a .length property, so no more error
    return arg;
}

loggingIdentity({length : 10 })