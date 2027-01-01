//Level 1: Bitwise Operations :
function bitwiseAND(a, b) {
    return a & b;
}

function bitwiseOR(a, b) {
    return a | b;
}

function bitwiseXOR(a, b) {
    return a ^ b;
}
console.log(bitwiseAND(7, 12));
console.log(bitwiseOR(7, 12));
console.log(bitwiseXOR(7, 12));
console.log((7).toString(2));

//Level 2: A Redundant Function:
function redundant(str) {
    return function() {
        return str;
    };
}
const f1 = redundant("apple");
const f2 = redundant("pear");
const f3 = redundant("");
console.log(f1());
console.log(f2());
console.log(f3());

//Level 3 : Get Notes Distribution:
function getNotesDistribution(students) {

    let allNotes = [];
    for (let student of students) {
        for (let note of student.notes) {
            allNotes.push(note);
        }
    }
    let validNotes = allNotes.filter(note => note >= 1 && note <= 5);

    return validNotes.reduce((distribution, note) => {
        distribution[note] = (distribution[note] || 0) + 1;
        return distribution;
    }, {});
}
console.log(getNotesDistribution([
    { name: "Steve", notes: [5, 5, 3, -1, 6] },
    { name: "John", notes: [3, 2, 5, 0, -3] }
]));
// ➞ {5:3, 3:2, 2:1}
