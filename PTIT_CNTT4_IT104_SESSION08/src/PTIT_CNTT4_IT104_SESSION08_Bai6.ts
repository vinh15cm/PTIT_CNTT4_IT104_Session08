function searchElement<T>(dataArray: T[], targetValue: T): T | undefined {
    for (const element of dataArray) {
        if (element === targetValue) {
            return element;
        }
    }
    return undefined;
}

const studentNames = ["Huy", "Khanh", "Minh"];
const foundName = searchElement(studentNames, "Khanh");
console.log(foundName);

const oddNumbers = [2, 4, 6, 8];
const foundNumber = searchElement(oddNumbers, 6);
console.log(foundNumber);
