// genertic
function generic<T>(param:T):T{
    return param
}
generic("1")
generic(1)
// 1, kieu mang
let numbers:Number[]=[1,2,3,4,5];
let numbers1:Array<number>=[2,5,7,9];
let studentName: Array<string>=["hoa","hong","nhung"]
//2, kieu record
const user_info:Record<string,string|number>={
    name:"nhung",
    age:20,
}
//3, kieu partial
interface Contact{
    email:string;
    phone:string;
}
const partialUser:Partial<Contact>={
    email:"hoa@gmail"
}
// kieu readonly : chi doc , hien thi khong duoc cap nhat , chinh sua
interface Score{
    math:number,
    physic:number
}
const score1:Readonly<Score>={
    math:10,
    physic:5
}
// 5,pick:tuy chon
interface User{
    id:string,
    name:string,
    email:string,
    address:string
    salary:string
}
let user1:Pick<User,"name"|"address"|"id">={
    name:"Hoa",
    address:"Ha Noi",
    id:"11"
}
// omit loai bo mot so key khong can thiet
let user2: Omit<User,"salary">={
    id:"001",
    name:"Hoa",
    email:"hoa@gmail.com",
    address:"HN"
}