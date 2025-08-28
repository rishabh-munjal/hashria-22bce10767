const fs = require('fs');
const path = require('path');


/**
 * Converts a string representation of a number in a given base to a BigInt.
 * Supports bases up to 36 (0-9, a-z).
 * @param {string} str The string to parse.
 * @param {number} base The base of the number.
 * @returns {BigInt} The parsed BigInt value.
 */
const parseBigIntFromBase = (str, base) => {
  const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
  let result = 0n;

  for (const char of str.toLowerCase()) {
    const digit = BigInt(digits.indexOf(char));
    result = result * BigInt(base) + digit;
  }

  return result;
};

/**
 * Recovers the constant 'c' by evaluating the Lagrange polynomial at x=0.
 * @param {Array<[BigInt, BigInt]>} points The array of [x, y] coordinates.
 * @returns {BigInt} The calculated value of 'c'.
 */
const recoverConstantC = (points) => {
  let constantC = 0n;

  for (let i = 0; i < points.length; i++) {
    const [xi, yi] = points[i];
    let numerator = 1n;
    let denominator = 1n;

    for (let j = 0; j < points.length; j++) {
      if (i === j) continue;
      const [xj] = points[j];
      numerator *= -xj;
      denominator *= xi - xj;
    }

    let term = yi * numerator;
    if (denominator < 0n) {
      term = -term;
      denominator = -denominator;
    }


    constantC += term / denominator;
  }

  return constantC;
};


try {
  const inputFilePath = path.join(__dirname, 'input.json');
  const rawData = fs.readFileSync(inputFilePath, 'utf8');
  const jsonData = JSON.parse(rawData);
  const { n, k } = jsonData.keys;
  let dataPoints = [];
  for (const key in jsonData) {
    if (key === 'keys') continue;

    const x = BigInt(key);
    const { base, value } = jsonData[key];
    const y = parseBigIntFromBase(value, parseInt(base));

    dataPoints.push([x, y]);
  }


  dataPoints.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  const selectedPoints = dataPoints.slice(0, k);

  const recoveredConstantC = recoverConstantC(selectedPoints);

  console.log('Calculation Complete!');
  console.log(`Using ${k} points from a set of ${n} total points.`);
  console.log(`Recovered secret (c): ${recoveredConstantC.toString()}`);


} catch (error) {
  console.error('An error occurred:', error.message);
  process.exit(1);
}






































































//22bce10767 rishabh munjal