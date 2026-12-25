// Write a JavaScript program that creates a class called Bank with properties for bank names and branches. Include methods to add a branch, remove a branch, and display all branches. Create an instance of the Bank class and perform operations to add and remove branches.

interface Bank{
    bankName : string,
    branches : string[]
}

class Bank{
    constructor(){
        this.bankName = '';
        this.branches = [];
    }

    addBranch(branch : string){
        this.branches.push(branch);
        console.log(`${branch} added successfully.`);
    }

    removeBranch(branch : string){
        const idx = this.branches.indexOf(branch);
        if(idx !== -1){
            this.branches.splice(idx, 1);
            console.log(`Branch ${branch} removed successfully.`);
        } 
        else {
        console.log(`Branch "${branch}" does not exist.`);
        }
    }

    displayBranches() {
        if (this.branches.length === 0) {
          console.log('No branches available.');
        } else {
          console.log('List of Bank Branches:');
          this.branches.forEach((branch, index) => {
            console.log(`${index + 1}. ${branch}`);
          });
        }
    }
}

const UnionBank = new Bank();

UnionBank.addBranch("Mangaon");
UnionBank.addBranch("Akurdi");
UnionBank.displayBranches();