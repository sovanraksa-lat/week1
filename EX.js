// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks
let scores = [50, 55 ,60, 65,70]
// TODO: Step 2 - Loop through the array to compute the total
let total = 0
for (let i = 0; i<5; i++){
    total += scores[i];
}
console.log("Total:%d\n", total);
// TODO: Step 3 - Calculate average from the total
let arv = total/5
console.log("Average: %d\n", arv)
// TODO: Step 4 - Use if-else to print the overall grade
if (arv >= 90){
    console.log("Grade: A")
} else if (arv >= 80){
    console.log("Grade: B")
} else if (arv >= 70){
    console.log("Grade: C")
} else{
    console.log("FAIL")
}
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
