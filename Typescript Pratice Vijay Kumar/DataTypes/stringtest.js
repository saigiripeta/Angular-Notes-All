/*
Same var keyword is used to store string datatype.
*/
var tech_1 = "Angular";
var tech_2 = "Spring Boot";
var tech3 = "sql Database";
console.log('Front End Technology ==>' + tech_1);
console.log('Back End End Technology ==>' + tech_2);
console.log('Database Technology ==>' + tech3);
var fullstack = "".concat(tech_1, " <===> ").concat(tech_2, " <===> ").concat(tech3);
console.log("Full Stack Technology ==>" + fullstack);
var table_name = "products";
var column_name = "price";
var price_value = '1000';
var sql_query = "\nselect * from ".concat(table_name, " where ").concat(column_name, " = ").concat(price_value, "\n");
console.log("SQL Query ===>" + sql_query);
