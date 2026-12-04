function multiplyBy5(nums){
    return nums*5
}
multiplyBy5.power=3

console.log(multiplyBy5(5));
console.log(multiplyBy5.power)
console.log(multiplyBy5.prototype)


function createUser(userName,score){
    this.userName=userName
    this.score=score 
}


createUser.prototype.increase=function(){
    this.score++
}
createUser.prototype.printMe=function(){
    console.log(`score is ${this.score}`)
}

const chai=new createUser("chai",25)
const tea=createUser("tea",250)
chai.printMe()