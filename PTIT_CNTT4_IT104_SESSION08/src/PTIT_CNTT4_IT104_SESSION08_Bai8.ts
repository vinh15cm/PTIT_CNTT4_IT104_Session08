function partialUpdate<T>(object: T, changes: Partial<T>): T {
    return { ...object, ...changes };
}

const user = { name: 'Tom', age: 25, job: 'Engineer' };

const user3 = partialUpdate(user, { age: 26 });
console.log(user3);

const user4 = partialUpdate(user, { name: 'Sam', job: 'Artist' });
console.log(user4);
