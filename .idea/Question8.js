let x = 15;

function check(y) {
    if (y % 3 == 0 && y % 5 == 0) {
        console.log("Divisible by both");
    } else if (y % 3 == 0) {
        console.log("Divisible by 3 only");
    } else if (y % 5 == 0) {
        console.log("Divisible by 5 only");
    } else {
        console.log("Not divisible by 3 or 5");
    }
}

check(x);