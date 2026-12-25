interface Repository<T> {
    getById(id: number): T | undefined;
    save(item: T): void;
}

// Usage
class UserRepository implements Repository<string>{
    getById(id: number): string | undefined {
        return "hello"
    }

    save(item: string): void {
        console.log("hello");
        
    }
}

