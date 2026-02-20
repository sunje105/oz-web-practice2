function getAverages(scores) {
    if (scores.length === 0) {
        return 0; // Avoid division by zero
    }
    let sum = 0;
    for (const score of scores) {
        sum += score;
    }
    return sum / scores.length;
}

let scores = [90, 80, 70, 60, 50];
let average = getAverages(scores);
console.log(average); // 70