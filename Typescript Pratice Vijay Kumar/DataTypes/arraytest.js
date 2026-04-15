// Array ==> We can store more than one  value
// Number Array ==> We can store more than one number
// string Array ==> Can store more than one string   
// syntax:
// var <array_name> :number[] = [<value1>, <value2>, <value3>];
// var <array_name> : Array<number> =[<value1>, <value2>, <value3>];
var products = [1, 2, 3, 4, 5];
products.forEach(function (ele, ind) {
    console.log("Index is ==>" + ind, "Element is ===>" + ele);
});
