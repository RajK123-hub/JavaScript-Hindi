// const user = {
//     userName:"Raj Kiran",
//     loginCount:8,
//     signedIn:true,

//     getUserDetails: function(){
//         console.log("Got user details from dataBase")
//         console.log(`UserName : ${this.userName}`)
//         console.log(this)
//     }
// }
// console.log(user.userName)
// console.log(user.getUserDetails())



function User(userName,loginCount,isLoggedIn){
    this.userName = userName
    this.loginCount=loginCount

    this.greeting = function(){
        console.log(`Welcome ${this.userName}`)
    }
    return this

}

const userOne = User('Raj Kiran',12,true)
const UserTwo = User("ChaiAurCode")
console.log(userOne)
console.log(UserTwo)