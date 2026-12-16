
let array = [10, 50, 30, 40, 20];

array.sort(function(a, b) {
    return b - a;
});

console.log("Second Largest = " + array[1]);
