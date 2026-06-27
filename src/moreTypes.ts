let response: any = "42"; 
let numericLength: number = (response as string).length; // Forceful type assertion

  type Book = {
    name: string;
  };

let bookString = '{"name":"who moved my cheese"}';
let bookObject = JSON.parse(bookString) as Book

console.log(bookObject.name); // Output: who moved my cheese    

const input = document.getElementById("input") as HTMLInputElement; // forceful type assertion

input.value = "Hello, TypeScript!";


let value: any;
value = "chai";
value = [1, 2, 3];
value = 2.5;
value.toUpperCase();

let newValue: unknown;

newValue = "chai";
newValue = [1, 2, 3];
newValue = 2.5;
if (typeof newValue === "string") {
    newValue.toUpperCase();
}


try {    
    
}   catch (error) {
    if (error instanceof Error) {
        console.log("Error message:", error.message);
    } else {
        console.error("Unknown error:", error);
    }
}

const data: unknown = "This is a string";

const strData: string = data as string;

console.log(strData.length); // Output: 16  


type Role = "admin" | "editor" | "viewer";

function redirectBasedOnRole(role: Role): void {
    if (role === "admin") {
        console.log("Redirecting to admin dashboard...");
    } else if (role === "editor") {
        console.log("Redirecting to editor dashboard...");
    } else if (role === "viewer") {
        console.log("Redirecting to viewer dashboard...");
    } else {
        console.log("Invalid role.");
    }
    role;
}  

function neverReturns(): never {
 while (true) {
    // Infinite loop, never returns
 }
}