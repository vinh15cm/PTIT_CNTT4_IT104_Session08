"use strict";
function mergeObjects(firstObject, secondObject) {
    return Object.assign(Object.assign({}, firstObject), secondObject);
}
const personInfo = { name: "John", age: 30 };
const jobInfo = { title: "Software Engineer", company: "TechCorp" };
const mergedResult = mergeObjects(personInfo, jobInfo);
console.log(mergedResult);
