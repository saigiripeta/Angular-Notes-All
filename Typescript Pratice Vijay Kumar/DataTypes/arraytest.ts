// Array ==> We can store more than one  value

// Number Array ==> We can store more than one number

// string Array ==> Can store more than one string   


// syntax:

// var <array_name> :number[] = [<value1>, <value2>, <value3>];

// var <array_name> : Array<number> =[<value1>, <value2>, <value3>];

var products:number[]=[1,2,3,4,5];

products.forEach((ele,ind)=>{
    console.log("Index is ==>"+ind,"Element is ===>"+ele)
})


// Index is ==>0 Element is ===>1
// Index is ==>1 Element is ===>2
// Index is ==>2 Element is ===>3
// Index is ==>3 Element is ===>4
// Index is ==>4 Element is ===>5