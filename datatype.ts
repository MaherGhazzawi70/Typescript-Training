let Name = "Jhon Marston";
console.log(Name);
function add(a: number, b: number): number{
    return a + b;
}
console.log(add(10,5));
let name: string = "Anna";
let age: number = 28;
let Age: number;
Age = 35;
console.log(Age);
let numbers: number[] = [1,2,3];
console.log(numbers);
let stringArray: string[] = ["Hello","World"];
console.log(stringArray);
let names: Array<string> = ["Bob", "Marley"];
console.log(names);
let x: any = "hallo";
x = x.toUpperCase();
console.log(x);
let y: unknown;
y = 50;
if(typeof y === "number"){
console.log("Yes!!!!");
}




