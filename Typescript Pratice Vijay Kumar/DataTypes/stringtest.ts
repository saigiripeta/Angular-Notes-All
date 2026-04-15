/*
Same var keyword is used to store string datatype.
*/

var tech_1:string = "Angular";
var tech_2:string= "Spring Boot";
var tech3:string ="sql Database";

console.log('Front End Technology ==>'+tech_1);
console.log('Back End End Technology ==>'+tech_2);
console.log('Database Technology ==>'+tech3);

var fullstack :string = `${tech_1} <===> ${tech_2} <===> ${tech3}`;

console.log("Full Stack Technology ==>"+fullstack);


var table_name ="products";
var column_name:string ="price";
var price_value:string='1000';

var sql_query:string=
`
select * from ${table_name} where ${column_name} = ${price_value}
`;

console.log("SQL Query ===>"+sql_query)


// Front End Technology ==>Angular
// Back End End Technology ==>Spring Boot
// Database Technology ==>sql Database
// Full Stack Technology ==>Angular <===> Spring Boot <===> sql Database
// SQL Query ===>
// select * from products where price = 1000
