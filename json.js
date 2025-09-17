const input = {
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" },
  "3": { "base": "10", "value": "12" },
  "6": { "base": "4", "value": "213" }
};

// const input = {
//   "keys": { "n": 10, "k": 7 },
//   "1": { "base": "6", "value": "13444211440455345511" },
//   "2": { "base": "15", "value": "aed7015a346d635" },
//   "3": { "base": "15", "value": "6aeeb69631c227c" },
//   "4": { "base": "16", "value": "e1b5e05623d881f" },
//   "5": { "base": "8", "value": "316034514573652620673" },
//   "6": { "base": "3", "value": "2122212201122002221120200210011020220200" },
//   "7": { "base": "3", "value": "20120221122211000100210021102001201112121" },
//   "8": { "base": "6", "value": "20220554335330240002224253" },
//   "9": { "base": "12", "value": "45153788322a1255483" },
//   "10": { "base": "7", "value": "1101613130313526312514143" }
// };

// Step 1: Extract k
const k = input.keys.k;

// Step 2: Convert all roots to base 10 using BigInt
let roots = [];
for (let key in input) {
  if (key === "keys") continue;
  const base = parseInt(input[key].base);
  const value = input[key].value;
  try {
    const root = BigInt(parseInt(value, base));
    roots.push(root);
  } catch (e) {
    console.error(`Error parsing key ${key}:`, e.message);
  }
}

// Step 3: Sort and select first k roots
roots.sort((a, b) => (a < b ? -1 : 1));
const selectedRoots = roots.slice(0, k);
console.log("Selected roots (base 10):", selectedRoots.map(r => r.toString()));

// Step 4: Compute constant term (product of negated roots)
let constantTerm = 1n;
for (let root of selectedRoots) {
  constantTerm *= -root;
}

console.log("\n✅ Constant Term of Polynomial:");
console.log(constantTerm.toString());



