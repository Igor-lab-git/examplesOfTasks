

const arr = ["http://vcvcvcv", "http://dfdfdffdfdf", "dfdfdfdf", "dfdfdfdf", "dfdfdfhttp://", "dfdfdfhttp://"];

const fil = arr.filter((item) => item.startsWith("http://"));
const fil2 = arr.filter((item) => item.endsWith("http://"));

console.log(fil)
console.log(fil2)



const order = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
console.log(order.indexOf(5), "indexOf")


console.log(Math.floor(Math.random() * order.length + 1));
// console.log(num);

for(let i = order.length -1; i >= 0; i--) {
    console.log(order[i]);
    
}

console.log(Math.floor(1,9255));




for(let i = order.length -1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temp = order[i];

    order[i] = order[randomIndex];
    order[randomIndex] = temp
};

console.log(order);




