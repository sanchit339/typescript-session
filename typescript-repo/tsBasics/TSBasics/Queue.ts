class AsyncQueue {
    private tasks: (() => Promise<void>)[] = [];
    private executing: boolean = false;

    constructor() {}

    enqueue(task: () => Promise<void>): void {
        this.tasks.push(task);
        this.processTasks();
    }

    async dequeue(): Promise<void> {
        if (!this.executing && this.tasks.length > 0) {
            const task = this.tasks.shift();
            if (task) {
                this.executing = true;
                await task();
                this.executing = false;
                this.processTasks();
            }
        }
    }

    size(): number {
        return this.tasks.length;
    }

    private async processTasks(): Promise<void> {
        if (!this.executing && this.tasks.length > 0) {
            await this.dequeue();
        }
    }
}
