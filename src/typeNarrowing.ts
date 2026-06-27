function getTea(kind: string | number){
    if(typeof kind === "string"){
        return `You ordered a ${kind} tea.`;
    }
    return `You ordered a tea with code ${kind}.`;
}


function serveTea(msg?: string){
    if(msg){
        return `${msg} Enjoy your tea!`;
    } else {
        return "You ordered a tea.";
    }
}


function orderTea(size: "small" | "medium" | "large" | number){
    if(size === "small"){
        return "You ordered a small tea.";
    } 
    if(size === "medium" || size === "large"){
        return "You ordered a " + size + " tea.";
    }
    return `You ordered a tea with size code ${size}.`;
}




class kulhadChai {
    serve(){
        return "Serving kulhad chai!";
    }   
}

class cuttingChai {
    serve(){
        return "Serving cutting chai!";
    }
}

function serveChai(chai: kulhadChai | cuttingChai){
    if(chai instanceof kulhadChai){
        return chai.serve();
    }
}


type ChaiOrder = {
    type: string;
    sugar: number;
}

function isChaiOrder(obj: any): obj is ChaiOrder{
    return typeof obj === "object" &&
           typeof obj !== null &&
           typeof obj.type === "string" && 
           typeof obj.sugar === "number";
}

type MasalaChai = {type: "masala"; spicelevel: number};
type GingerChai = {type: "Ginger"; amount: number};
type ElaichiChai = {type: "Elaichi"; aroma: number};


type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order: Chai){
    switch(order.type){
        case "masala":
            return "Masala chai"
            break;
        case "Ginger":              
            return "Ginger chai"
            break;
        case "Elaichi":            
            return "Elaichi chai"
            break;  
    }
}

function brew(order: MasalaChai | GingerChai) {
    if ("spiceLevel" in order) {
        // TypeScript automatically narrows the type to MasalaChai here
        return `Brewing Masala Chai with spice level ${order.spiceLevel}`;
    }
}

function isStringArray(arr: unknown): arr is string[] {
    return Array.isArray(arr) && arr.every(item => typeof item === "string");
}