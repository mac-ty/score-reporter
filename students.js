class Student {
    constructor (name, score) {
        this.name = name;
        this.score = score;
    }

    getGrade() {
        if (!(this.score >= 0 && this.score <= 100)) return "Invalid score to grade";

        if (this.score >= 80) return "A";
        else if (this.score >= 70) return "B";
        else if (this.score >= 60) return "C";
        else return "F";
    }

    hasPassed() {
        return this.score >= 60;
    }
}

const s1 = new Student("Ama", 73);
const s2 = new Student("Theodore", 89);
const s3 = new Student("Henry", 24);
// console.log(s1.name + " got " + s1.getGrade());
// console.log(s2.name + " got " + s2.getGrade());
// console.log(s3.name + " got " + s3.getGrade());

const students = [s1, s2, s3];

students.forEach(function (student) {
    console.log("Name: " + student.name + "    Score: " + student.score);
})

const studentNames = students.map(student => student.name);
console.log("Student names: ", studentNames);

const studentsWhoPassed = students.filter(student => student.hasPassed());
console.log("Students who passed: ", studentsWhoPassed);

const studentScores = students.map(student => student.score);
console.log("Student marks: ", studentScores);

const highestScore = Math.max(...studentScores);
console.log("Highest: ", highestScore);

const userName = "ama";
console.log("Lowercase: ", userName);
console.log("Uppercase: ", userName.toUpperCase());

students.forEach(function (student) {
    if (student.name.includes("a")) {
        console.log(student.name + " contains \"a\"");
    }
    else {
        console.log(student.name + " doesn't contain \"a\"");
    }
})