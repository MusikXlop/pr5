
let styles = ["Jazz", "Blues"];
console.log(styles);

styles.push("Rock-n-Roll");
console.log(styles);

styles[Math.floor(styles.length / 2)] = "Classics";
console.log(styles);

console.log(styles.shift());
console.log(styles);

styles.unshift("Rap", "Reggae");
console.log(styles);



function sumInput() {
    let numbers = [];
    while (true) {
        let value = prompt("Введіть число:", "");
        if (value === "" || value === null || !isFinite(value)) break;
        numbers.push(+value);
    }
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}





function getMaxSubSum(arr) {
    let maxSum = 0;
    let partialSum = 0;

    for (let item of arr) {
        partialSum += item;
        if (partialSum > maxSum) maxSum = partialSum;
        if (partialSum < 0) partialSum = 0;
    }

    return maxSum;
}

// приклади
console.log(getMaxSubSum([-1, 2, 3, -9]));       
console.log(getMaxSubSum([2, -1, 2, 3, -9]));    
console.log(getMaxSubSum([-1, 2, 3, -9, 11]));   
console.log(getMaxSubSum([-2, -1, 1, 2]));       
console.log(getMaxSubSum([100, -9, 2, -3, 5]));  
console.log(getMaxSubSum([1, 2, 3]));            
console.log(getMaxSubSum([-1, -2, -3]));         
