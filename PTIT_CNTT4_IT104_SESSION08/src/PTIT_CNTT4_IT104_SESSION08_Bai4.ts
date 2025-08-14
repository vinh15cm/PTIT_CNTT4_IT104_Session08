function mergeObjects<T, U>(firstObject: T, secondObject: U): T & U {
    return { ...firstObject, ...secondObject };
}

const personInfo = { name: "John", age: 30 };
const jobInfo = { title: "Software Engineer", company: "TechCorp" };

const mergedResult = mergeObjects(personInfo, jobInfo);
console.log(mergedResult);
