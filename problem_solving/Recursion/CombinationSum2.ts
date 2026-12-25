/**
 * @Question : https://leetcode.com/problems/combination-sum-ii/description/
 * 
 */

function solve(idx : number, arr : number[], result : number[][], temp : number[], target : number){
    // at any index check the base case
    if(target === 0){
        result.push([...temp]);
        return;
    }

    for(let i = idx ; i < arr.length ; ++i){
        // this check 
        if(i > idx && arr[i] === arr[i - 1]) continue; // for other recursoin calls this might affect due to similar elements
        if(arr[i] > target) break;

        temp.push(arr[i]);
        solve(i + 1, arr, result, temp, target - arr[i]);
        temp.pop(); 
    }
}


// sort it and return the substring
function combinationSum2(candidates: number[], target: number): number[][] {
    let temp : number[] = [];
    let result : number[][] = [];
    candidates.sort((a, b) => a - b);
    solve(0, candidates, result, temp, target);
    return result;
};