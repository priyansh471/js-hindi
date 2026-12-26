const accountId = 123456   // can not change const values 
let accountEmail = "freelancer@gmail.com"  //let values are able to changed 
var accountPassword = "789446"  //var values are also able to change 
accountCity = "jaipur"   // System -> by default var.
let accountState;   // <- Undefined value
var accounttype = 413


// accountId = 4 // not allowed


accountEmail = "accountgmail@gmail.com"
accountPassword = "156345"
accountCity = "bareilly"  
accounttype = 555

console.log(accountId);

/*
Prefer not to use var 
because of issue in block scope and functional scope
*/

console.table([accountId,accountEmail,accountPassword,accountCity,accountState,accounttype]);

