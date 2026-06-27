let subscribers: string | number | boolean | object | any[] | null | undefined = "John Doe";
subscribers = 1000; 
subscribers = true;
subscribers = { name: "John Doe", age: 30 };
subscribers = ["John", "Jane", "Doe"];
subscribers = null;
subscribers = undefined;


let apiRequestStatus: "pending" | "success" | "error" = "pending";
apiRequestStatus = "success";
apiRequestStatus = "error";


let airlineSeat: "window" | "aisle" | "middle" = "window";
airlineSeat = "aisle";
airlineSeat = "middle";


const orders = ['234','567','890']
let currentOrder: string | undefined; 
for(let order of orders) {
    if(order === '567') {
        currentOrder = order;
        break;
    }   
}
console.log(currentOrder); // Output: '567'