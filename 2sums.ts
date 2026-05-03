


const twoSum = (arr:number[],target:number) =>  {

    if(arr.length === 0) return false

    let  l = 0
    let r = arr.length - 1

    while (l<r) {
        const sum = arr[l]+arr[r] 
        if(sum === target) {
            return true
        }
        if(sum < target) {
            l++
        }else{
            r--
        }
    }
    return false
}


console.log(twoSum([1,3,5,7,9],8))