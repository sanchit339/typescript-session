/**
 * @Question : https://leetcode.com/problems/combination-sum/
 */

function solve(idx : number, arr : number[], temp : number[], result:number[][], target : number){
    if(idx === arr.length){
        if(target === 0){
            result.push([...temp]);
        }
        return;
    }

    if(arr[idx] <= target){
        temp.push(arr[idx]);
        solve(idx, arr, temp, result, target - arr[idx]);
        temp.pop(); // while backtrack
    }

    solve(idx + 1 , arr, temp, result, target);
}

function combinationSum(candidates: number[], target: number): number[][] {
    let temp :number[] = [];
    let result : number[][] = [];
    
    solve(0, candidates, temp, result, target);
    return result;
};