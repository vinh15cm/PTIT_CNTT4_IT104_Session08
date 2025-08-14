"use strict";
// genertic
function generic(param) {
    return param;
}
generic("1");
generic(1);
// 1, kieu mang
let numbers = [1, 2, 3, 4, 5];
let numbers1 = [2, 5, 7, 9];
let studentName = ["hoa", "hong", "nhung"];
//2, kieu record
const user_info = {
    name: "nhung",
    age: 20,
};
const partialUser = {
    email: "hoa@gmail"
};
const score1 = {
    math: 10,
    physic: 5
};
let user1 = {
    name: "Hoa",
    address: "Ha Noi",
    id: "11"
};
// omit loai bo mot so key khong can thiet
let user2 = {
    id: "001",
    name: "Hoa",
    email: "hoa@gmail.com",
    address: "HN"
};
