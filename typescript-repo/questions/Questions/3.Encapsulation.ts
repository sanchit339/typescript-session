class BankAccount{
    private _balance : number;
    private _accountNumber : string;

    constructor(balance : number , accountNumber : string){
        this._balance = balance;
        this._accountNumber = accountNumber;
    }
    
    deposit(money : number) : string{
        this._balance += money;
        return `Money Deposited Successfully`;
    }

    withDraw(money : number) : number{
        this._balance -= money;
        return money;
    }
    getBalance() : number {
        return this._balance;
    }

    getAccountDetails() : string {
        return this._accountNumber;
    }
}

const account1 = new BankAccount(1000 , "IOBA0001213");
account1.deposit(100);
let Balance = account1.getBalance();
console.log(Balance);

let ACN = account1.getAccountDetails();
console.log(ACN);
