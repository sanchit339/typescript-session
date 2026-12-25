function extend(obj1 : any, obj2 : any) {
    const mergedObj = {};

    for (let obj in obj1) {
        mergedObj[obj] = obj1[obj];
    }

    for (let obj in obj2) {
        mergedObj[obj] = obj2[obj];
    }

    return mergedObj;
}


const obj1 = {
    a : 1,
    b : 2,
    c : 3,
}

const obj2 = {
    a : 2,
    d : 3
}

let MergedObj = extend(obj1 , obj2);
console.log(MergedObj);

