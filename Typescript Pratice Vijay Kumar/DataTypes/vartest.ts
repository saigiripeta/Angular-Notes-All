/* 
Variables are used to store any type of data

We have var keyword in typescript to store any type of data.

Syntax: var <var-name>: datatype = value;
              
                (or)

         var <variable-name> = value;
*/

var value:number =100; // number

var value2 :number = 100.1234 // Float number

var value3 :number = 0x123ABC; // Hexa Decimal

var value4 :number = 0o123;  // octal System

var value5 : number = 0b01010111;// Binary System.

console.log("Number value==>" + value);
console.log("Float Number value==>" +value2);
console.log("Hexa Decimal ==>" +value3);
console.log("Octal System ==>" +value4);
console.log("Binary System==>" +value5);