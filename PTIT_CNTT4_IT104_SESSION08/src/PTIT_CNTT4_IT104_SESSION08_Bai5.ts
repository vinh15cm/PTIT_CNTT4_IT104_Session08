function findFirstMatch<T>(dataArray: T[], condition: (element: T) => boolean): T | undefined {
    for (const element of dataArray) {
        if (condition(element)) {
            return element;
        }
    }
    return undefined;
}

const numberList1 = [5, 9, 12, 15, 18];

const firstEvenNumber = findFirstMatch(numberList1, (value) => typeof value === 'number' && value % 2 === 0);

console.log(firstEvenNumber);
