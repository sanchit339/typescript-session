/**
 * @Question : Problem: Create a class `AsyncQueue` that represents a queue of asynchronous tasks. Implement 
methods `enqueue()` to add a task to the queue, `dequeue()` to remove and execute the next task 
in the queue, and `size()` to return the current size of the queue.
 */

/**
 * @BreakDown : Let A task in execution return a promise that it till return something
 */
const _ = require('lodash')

class AsyncQueue{
    constructor(){
        this.arrOfTasks = [];
        this.taskInExecution = {};
        this.size = 0;
    }

    enqueue(task) {
        this.arrOfTasks.push(task);
        this.size = this.arrOfTasks.length;
    }

    dequeue(){
        if(this.arrOfTasks.length == 0){
            return "No task Avaliable";
        }
        let task = this.arrOfTasks.pop();
        this.taskInExecution = _.tail(this.arrOfTasks)
        this.size = this.arrOfTasks.length;
        return task;
    }

    size(){
        return this.size;
    }
}

const asyncQueue = new AsyncQueue();
asyncQueue.size
console.log(asyncQueue.dequeue());
asyncQueue.enqueue({'task1' : "hello"});
