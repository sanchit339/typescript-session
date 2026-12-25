type Func<T> = (arg: T) => T;

function compose<T>(...funcs: Func<T>[]): Func<T> {
    return (x: T) => {
        return funcs.reduceRight((acc, func) => func(acc), x);
    };
}
