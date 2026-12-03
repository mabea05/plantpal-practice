
console.log("PlantPal is growing!");

const plants = ["Basil", "Sunflower", "Aloe Vera"];

plants.forEach((plant, index) => {
  console.log(`${index + 1}. ${plant}`);
});

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Peace Lily", moisture: 28 },
  { name: "Spider Plant", moisture: 30 },
  { name: "Rose", moisture: 45 },
];

// Plants with moisture below 30 need water.
// Exactly 30 does NOT need water because we use < instead of <=.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));



