// Functions
function printHelloWorld(){
    console.log("Hello World!");  
};

// Function call
printHelloWorld();

// Functions with arguments
function greet(name){
    console.log("Namaste " + name);
    
};

greet("Akash");
greet("Sujata");

// Function with multiple arguments
function sum(a,b){
    let sum = a+b;
    console.log(sum);
    
}
sum(10,20);

function multiplication(a,b)
{
    let multiplication = a * b ;
    console.log(multiplication);
    
};

multiplication(10,20);

function square(val){
    let square = val*val;
    return square;
};

let result = square(2);
console.log(result);


// if else using functions
// creation a function to check if a person is eligible for voting or not?

function voterEligibility(age){
    if(age>=18)
    {
        console.log("Eligible!");
    }
    else if(age<1){
        console.log("Enter valid age!");
    }
    else{
        console.log("Not eligible!");
    }
};

voterEligibility(18);

// write a function to check if a number is even or odd
function isEvenOdd(num){
    if(num%2===0)
    {
        console.log("Even");
    }
    else{
        console.log("Odd");
        
    }
}

isEvenOdd(3)