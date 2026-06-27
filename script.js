const scores = [85, 42, 67, 73, 90, 55, 60];
const grades = [];
let passed = 0;
let highest = 0;

for (let i = 0; i < scores.length; i++) {
    if (!(scores[i] >= 0 && scores[i] <= 100)) continue;

    switch (true) {
        case (scores[i] >= 80):
            grades[i] = "A";
            break;
        case (scores[i] >= 70):
            grades[i] = "B";
            break;
        case (scores[i] >= 60):
            grades[i] = "C";
            break;
        default:
            grades[i] = "F";
            break;
    }

    // if (scores[i] >= 80 && scores[i] <= 100) grades[i] = "A";
    // else if (scores[i] >= 70 && scores[i] <= 79) grades[i] = "B";
    // else if (scores[i] >= 60 && scores[i] <= 69) grades[i] = "C";
    // else grades[i] = "F";

    console.log("Score " + scores[i] + " -> Grade " + grades[i]);
    if (scores[i] >= 60) passed++;

    if (scores[i] > highest) highest = scores[i];
}

console.log("The number of students who passed: ", passed);
console.log("The number of students who failed: ", scores.length - passed);