function checkPalindrome(str :string, idx : number, n : number) : boolean {
    let p_str = str.split('').reverse().join('');
    return str === p_str
}

function solve(idx :number, str : string, result : string[][], temp : string[]){
    if(idx === str.length){
        result.push([...temp]);
        return;
    }

    for(let i = idx ; i < str.length ; ++i){
        let subStr = str.substring(idx, i + 1);
        if(checkPalindrome(subStr, idx, i)){
            temp.push(subStr);
            solve(i + 1, str, result, temp);
            temp.pop();
        }
    }


}

function partition(s: string): string[][] {
    let temp :string[] = [];
    let result : string[][] = [];
    solve(0, s, result, temp);
    return result;
};