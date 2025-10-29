// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`);
  });
};

const makePeopleHappy = (arr) => {
  arr.forEach((happy) => (happy.isHappy = true));
};

const getEvenNumbers = (arr) => {
  return arr.filter((even) => even % 2 === 0);
};

const doubleEveryNumber = (arr) => {
  return arr.map((num) => num * 2);
};

const convertToBooleans = (arr) => {
  return arr.map((value) => Boolean(value));
};

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => {
  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    callback(value);
  }
};

const myMap = (arr, transform) => {
  return arr.map((value) => transform(value));
};

const myFilter = (arr, test) => {
  return arr.filter((value) => test(value));
};

const myFind = (arr, test) => {
  return arr.find((value) => test(value));
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
