// changing var into let, to be able to save the value in it
for (let i = 1; i <= 5; i++) { 
    setTimeout(function () {
      //printing
      console.log(`Tick ${i}`);
    }, i * 1000);
  }
  
//   // using closure
//   for (var i = 1; i <= 5; i++) {
        //calling i function and locking the i value inside it
//     ((i) => {
//       setTimeout(function () {
//         console.log(`Tick ${i}`);
//       }, i * 1000);
//     })(i);
//   }
  
//   // using arrow function
    //creating the function that gets label and delay as parameters
//   const tick = (label, delay) => setTimeout(() => console.log(label), delay); 
//   for (let i = 1; i <= 5; i++) {
//     //calling our function
//     tick(`Tick ${i}`, i * 1000); 
//   }

// staircase
// use arrow function to start building
const buildRow = (num, cols) => {
    let rowStr = ""; // we're saving a blank text  to get the final text there
    
    for (let i = 0; i < cols; i++) {
        // adding the number and space if it's not the last number
      rowStr += num + (i < cols - 1 ? " " : "");
    }
    return rowStr; //returning the final text into the variable above
  };
  
  //time to print, baby xd
  for (let i = 1; i <= 10; i++) {
    console.log(`Row ${i}:  ${buildRow(i, i)}`);
  }
  

  // run with the label
  const findHeavyRow = (limit, maxRows = 10) => {
    let result = ""; //same blank saver variable
    
    // giving a label to the loop
    staircase: for (let i = 1; i <= maxRows; i++) {
      let sum = 0; //counter is becoming 0 after each iteration
      
      for (let j = 1; j <= i; j++) {
        sum += i;
        // if sum is = or > than the limit, we break the loop
        if (sum >= limit) {
          result = `Row ${i} hit the limit: sum = ${sum}`;
          break staircase; 
        }
      }
    }
    return result; // returning the final result
  };
  
  console.log(findHeavyRow(50)); //testing what happens when the limit is 50
  console.log(findHeavyRow(200, 20)); // testing what happens then the limit is 200 and when we change the default maxRows into 20

//hackerLoop exercise
const s1 = 3; 
const s2 = 1; 
const s3 = 4;
// giving default parameters
const crackPin = (s1 = 1, s2 = 1, s3 = 1) => {
  let attempts = 0; //try counter
  // oiter loop has to be names as hackerLoop
  hackerLoop: for (let i = 1; i <= 5; i++) {       // first number (classic i)
    for (let j = 1; j <= 5; j++) {                 // 2nd number (j)
      for (let k = 1; k <= 5; k++) {               // 3rd number (k)
        
        attempts++; // try counter is growing by 1 after each attempt
        // checking if we found the pin
        if (i === s1 && j === s2 && k === s3) {
          // if found, we break the loop
          break hackerLoop; 
        }
      }
    }
  }
  return attempts; // returning the fnal value of try counter
};

//calling the function + saving the attempts number
const attemptsCount = crackPin(s1, s2, s3);
console.log(`PIN found: ${s1}-${s2}-${s3}`);
console.log(`Cracked in ${attemptsCount} attempt(s)`);
//checking what happens if the defaults are all 5
console.log(`Bonus A: Cracked in ${crackPin(5, 5, 5)} attempt(s)`);