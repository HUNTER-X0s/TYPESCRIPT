// 1. Type Aliases vs Interfaces Example
type orderTea = {
    type: string;
    sugar: number;
    strong: boolean;
};

function makeTea(order: orderTea) {
    console.log(order);
}

function serveTea(order: orderTea) {
    console.log(order);
}

// 2. Class Implementation Example
type TeaRecipe = {
    water: number;
    milk: number;
}

// Fixed: Added the missing properties required by the TeaRecipe contract
class MasalaChai implements TeaRecipe {
    water: number = 250;
    milk: number = 100;
}

// 3. Interface Re-opening & Inheritance Example
interface User {
    readonly dbId: number;
    email: string;
    userId: number;
    googleId?: string;
    startTrail(): string;
    getCoupon(couponname: string, value: number): number;
}

// Re-opening the interface to add githubToken
interface User {
    githubToken: string;
}

// Extending User to create Admin
interface Admin extends User {
    role: "admin" | "ta" | "learner";
}

// Fixed: Implementing all required fields for a User object correctly
const u1: User = {
    dbId: 101,
    email: "h@hitesh.com",
    userId: 1122,
    githubToken: "git_xyz",
    startTrail: () => "Trail started!",
    getCoupon: (name, val) => val
};

// 4. Readonly Properties Example
type Config = {
    readonly appName: string;
    version: number;
};

const cfg: Config = {
    appName: "Masterji",
    version: 1
};

// Note: cfg.appName = "ChaiCode" is omitted here because mutating a readonly property throws a compiler error.