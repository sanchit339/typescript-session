class Solution {
    solve(idx : number , arr : number[], ans : number[], n : number, sum : number){
        if(idx === n){
            ans.push(sum);
            return;
        }

        sum += arr[idx];
        this.solve(idx + 1, arr , ans , n , sum);
        sum -= arr[idx];
        this.solve(idx + 1, arr, ans , n , sum);
    }
    subsetSums(arr : number[],n : number){
        let ans : number[] = [];
        let sum : number = 0;

        this.solve(0 , arr, ans, n , sum);
        ans.sort((a , b) => a - b);
        return ans;
    }
}