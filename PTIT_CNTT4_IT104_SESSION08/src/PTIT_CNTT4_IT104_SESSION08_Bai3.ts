function reverseArray<T>(inputArray: T[]): T[] {
    const reversedArray: T[] = [];
    for (let index = inputArray.length - 1; index >= 0; index--) {
        reversedArray.push(inputArray[index]);
    }
    return reversedArray;
}

const numberList = [1, 2, 3, 4, 5];
console.log(reverseArray(numberList));

const nameList = ["Anh", "Chi", "Em"];
console.log(reverseArray(nameList));
