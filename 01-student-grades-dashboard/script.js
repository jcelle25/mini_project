// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...


function displayStudent({ name, grade = 0 }) {
  return `Student: ${name}, Grade: ${grade}`;
}


console.log("Names Before and After Uppercasing:");
students.forEach(student => {
  console.log(`Original: ${student.name}`);
  console.log(`Updated : ${student.name.toUpperCase()}\n`);
});
console.log("-----------------------------------------------------");

const topStudents = students.filter(s => (s.grade ?? 0) >= 85);
console.log("Top Students (grade ≥ 85):");
topStudents.forEach(student => {
  console.log(`${student.name} - ${student.grade}`);
});
console.log("------------------------------------------------------");

const total = students.reduce((sum, student) => sum + (student.grade ?? 0), 0);
const average = total / students.length;
console.log(`Average Grade: ${average.toFixed(2)}`);
console.log("------------------------------------------------------");

console.log("Student Display:");
students.forEach(student => {
  console.log(displayStudent(student));
});