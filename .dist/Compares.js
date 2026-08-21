
//QS odd even check
// let  number = 8;

// if(number % 2 == 0){

//     console.log("even number");
// }  
// else{

//     console.log("odd number");
// }



//QS

// let number = -5;

// if(number > 0){

//     console.log("Positive");

// } else if(number < 0){

//     console.log("negative");

// } else {

//     console.log("Zero");
// }



 //QS 3

//  let a = 10;
//  let b = 20;

//  if(a>b){

//     console.log("a is greater then b");

//  } else if (a<b){

//     console.log("a is smallest then b");

//  }else{

//     console.log("both are equal");
//  }


//QS3 three largest number

//  let a = 10;
//  let b = 20;
//  let c = 40;


//  if(a>b && a>c){

//     console.log("a is greater than b and c");

//  } else if (b>a && b>c){

//     console.log("b is greates  than a and c");

//  } else if(c>a && c>b){
//    console.log("c is greatest than a and b");
    
//  } else {

//     console.log(" a b & c is all equal together");
//  }


// check age eligible

// let age = 18;

// if(age >= 18){

//     console.log("I am eligible for voting");
// } else {

//     console.log("Not eligible for vote");
// }

// check driveine lincencense
// let age = 17;

// let hasLicencse = true;

// if(age>=18 && hasLicencse){

//     console.log("Person can drive");

// } else {

//     console.log("Person cannot drive");
// }

//check range of number

// let number = 100;

// if(number >=10 && number<=100){

//  console.log("number is range of 10 and 100");

// } else {

//     console.log("Number is not range of 10 and 100");
// }

// let sub1 = 80;
// let sub2 = 75;
// let sub3 = 70;

// if(sub1 >=40 && sub2>=40 && sub3>=40){

//  let average = (sub1+sub2+sub3)/3;

//  console.log("Average",average);
   
//    if(average>=75){

//     console.log("Distinction");

//    } else if(average>=60){

//     console.log("First Division");

//    } else if(average>=50){

//     console.log("Second devision");

//    } else {

//      console.log("Pass");
//    }

// }


// biill unites 

// let units = 250;

// let bill;

// if(units<=100){

//     bill = units * 5;
// } else if(units<=200){

//     bill = (100 * 5) + ((units - 100) * 7);



// } else {

//      bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
// }

// console.log("Electricity Bill: RS "+ bill);



/// correct credentials

// let username = (promt("admin"));
// let password = (promt("12345"));

// if(username == "admin"){
//     console.log("login sucessfully");

// } else {

//     console.log("unsuccessfully login");
// }

const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question("Enter your Salary: ", (salaryInput) => {
  readline.question("Enter years of experience: ", (expInput) => {

    let salary = Number(salaryInput);
    let experience = Number(expInput);
    let bonus = 0;

    if (experience >= 10) {
      bonus = salary * 0.20;
    } else if (experience >= 5) {
      bonus = salary * 0.10;
    } else if (experience >= 2) {
      bonus = salary * 0.05;
    }

    let finalSalary = salary + bonus;

    console.log("Original Salary: Rs " + salary);
    console.log("Bonus: Rs " + bonus);
    console.log("Final Salary: Rs " + finalSalary);

    readline.close();
  });
});



