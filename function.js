function add(a, b) {
  return a + b;
}

// console.log(add(2, 3)); // 5

// let myFunction = add;
// console.log(myFunction(2, 3)); // 5

function wrapper(func) {
  const result = func(2, 3);
    console.log(result);
  }

  wrapper(add); // 5