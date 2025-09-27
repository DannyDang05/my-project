const array = [1,2,3,4,5];
const newarray = array.filter((item,index) => {
    console.log(item,index)
    return item > 2 
})
console.log(newarray)