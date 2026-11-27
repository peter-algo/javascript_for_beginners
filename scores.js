let scores = [45, 80, 62, 91, 30];
let total = 0;
let passed = 0;

for (let i = 0; i < scores.length; i++) {
  total = total + scores[i];
  if (scores[i] >= 50) {
    passed++;
  }
}

let average = total / scores.length;
console.log("Total: " + total);
console.log("Average: " + average);
console.log("Passed: " + passed);
