

const checkPalindrome = (word:string) => {

    let len = word.length
    let l = 0
    let r = len - 1
    while(l<=r) {
        if(word[l]!== word[r]){
            return false
        }
        l++
        r--
    }
    return true
}


console.log(checkPalindrome('racecar'))
console.log(checkPalindrome('mouiom'))