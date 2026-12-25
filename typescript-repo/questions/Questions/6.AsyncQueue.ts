/**
 * @Question : Problem: Create a class `AsyncQueue` that represents a queue of asynchronous tasks. Implement 
methods `enqueue()` to add a task to the queue, `dequeue()` to remove and execute the next task 
in the queue, and `size()` to return the current size of the queue.
 */

/**
 * @Solution : Lets assume the task as the async function which will be executed
 */

import * as _ from 'lodash';

class AsyncTaskQueue{
    private tasks : (() => Promise<void>)[] = []; // task with empty array
    private inExection : boolean = false;

    enqueue(task : () => Promise<void>) : void {
        this.tasks.push(task);
    }

    async dequeue(): Promise<void> {
        if(!this.inExection && this.tasks.length > 0){
            const task = _.head(this.tasks);
            if(task){
                this.inExection = true;
                await task();
                this.inExection = false;
            }
        }
    }
    size() : number {
        return this.tasks.length;
    }
    // task(); // execute the task 
}