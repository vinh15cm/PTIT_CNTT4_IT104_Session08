function mergeNestedArrays<T>(nestedArray: T[][]): T[] {
    const flattenedArray: T[] = [];
    for (const subArray of nestedArray) {
        flattenedArray.push(...subArray);
    }
    return flattenedArray;
}

const matrixNumbers = [[10, 20], [30, 40], [50, 60]];
const mergedNumbers = mergeNestedArrays(matrixNumbers);
console.log(mergedNumbers);

const fruitGroups = [['mango', 'papaya'], ['kiwi'], ['orange', 'grape']];
const mergedFruits = mergeNestedArrays(fruitGroups);
console.log(mergedFruits);
