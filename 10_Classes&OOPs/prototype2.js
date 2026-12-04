// let myName = "Raj Kiran  "
// let myChannel = "chai    "
//                               // Our aim to make a method which cn remove extra space from the word or sentence from all the given word 
//                               // We can do this by trim function but we have to use with all the variable to achieve
// console.log(myName.truelength)
// console.log(myChannel.trueLenght)

let myHero = ["Thor","SpiderMan"]

let heroPower = {
    thor:"hammer",
    spiderMan : "sling",

    getSpiderPower : function(){
        console.log(`Spidy power is ${this.spiderMan}`)
    }
}

Object.prototype.raj = function(){
    console.log(`Raj is present in all Object`)
}

heroPower.raj()

myHero.raj()


// Inheritance

const User = {
    name : "Chai",
    email : "cjai@google.com"
}

const Teacher = {
    makeVideo : true
}

const TeacherSupport = {
    isAvailable : false
}

const TASupport = {
    makeAssignment :   `JS assignment`,
    fullTime : true,
    __proto__:TeacherSupport
}

// Modern Syntex

Object.setPrototypeOf(TeacherSupport,Teacher)

let anotherUserName = "ChaiAurCode   " 

String.prototype.trueLength = function(){
    console.log(`${this}`)
    console.log(`${this.name}`)
    console.log(`True lenght is : ${this.trim().length}`);
}

anotherUserName.trueLength()

