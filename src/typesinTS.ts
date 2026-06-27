//Type Annotation
let tea: string = "gingertea";
let price: number = 50;
let isHot: boolean = true;

console.log("Tea:", tea);
console.log("Price:", price);
console.log("Is hot:", isHot);

//Type Inference
let drink = "chai";
let cost = 30;
let isSweet = true;

console.log("Drink:", drink);
console.log("Cost:", cost);
console.log("Is sweet:", isSweet); 

// Basic types in TypeScript

let learnerName: string = "Anurag";
let learnerAge: number = 20;
let isLearningTypeScript: boolean = true;

console.log("Name:", learnerName);
console.log("Age:", learnerAge);
console.log("Learning TypeScript:", isLearningTypeScript);

// Arrays
let topics: string[] = ["types", "interfaces", "functions"];
let scores: Array<number> = [85, 90, 95];

console.log("Topics:", topics);
console.log("Scores:", scores);

// Tuple: fixed number of values with fixed types
let courseInfo: [string, number, boolean] = ["TypeScript", 30, true];

console.log("Course:", courseInfo[0]);
console.log("Total lessons:", courseInfo[1]);
console.log("Is active:", courseInfo[2]);

// Object type
let student: {
  id: number;
  name: string;
  email?: string;
} = {
  id: 1,
  name: "Anurag",
};

student.email = "anurag@example.com";

console.log("Student:", student);

// Type alias
type CourseLevel = "beginner" | "intermediate" | "advanced";

type Course = {
  title: string;
  level: CourseLevel;
  durationInHours: number;
};

let typescriptCourse: Course = {
  title: "TypeScript Basics",
  level: "beginner",
  durationInHours: 12,
};

console.log("Course details:", typescriptCourse);

// Interface
interface UserProfile {
  readonly userId: number;
  username: string;
  isActive: boolean;
}

let profile: UserProfile = {
  userId: 101,
  username: "coder_anurag",
  isActive: true,
};

console.log("Profile:", profile);

// Function parameter and return types
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

console.log("Total price:", calculateTotal(499, 2));

// Optional and default parameters
function createGreeting(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

console.log(createGreeting("Anurag"));
console.log(createGreeting("Anurag", "Welcome"));

// Union type
function printId(id: number | string): void {
  console.log("User ID:", id);
}

printId(101);
printId("TS-2026");

// Generic function
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

console.log("First topic:", getFirstItem(topics));
console.log("First score:", getFirstItem(scores));
