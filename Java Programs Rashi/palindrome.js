
let num = 121;
let temp = num;
let tot = 0;

while (num > 0) {
    let rem = num % 10;
    tot = tot * 10 + rem;
    num = Math.floor(num / 10);
}

if (temp == tot) {
    console.log("Palindrome");
}
else {
    console.log("Not Palindrome");
}
