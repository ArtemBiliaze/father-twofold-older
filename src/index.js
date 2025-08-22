/**
 * 
 * @param {number} fatherAge 
 * @param {number} sonAge 
 * @returns {string}
 */

const getAmountYears = (fatherAge, sonAge) => {
  if (fatherAge <= 0 || sonAge <= 0) {
    return "Age cannot be negative or zero!";
  }
  if (fatherAge - sonAge < 15) {
    return "The difference cannot be less than 15 years!";
  }
  let howMuchAge = fatherAge - (sonAge * 2);
  if (howMuchAge < 0) {
    return `${Math.abs(
      howMuchAge
    )} years ago the father was twice as old as his son`;
  }
  if (howMuchAge > 0) {
    return `In ${howMuchAge} years father will be twice as old as his son`;
  }
  if(howMuchAge === 0) {
    return "Right now the father is exactly twice as old as his son"
  }
};
