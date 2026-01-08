const clog = console.log

clog("Fibonacci!")

function fibs(num) {
    let fibArr = []
    let a = 0
    let b = 1
    for (let x = 0; x <= num; x++) {

        if (x < 2) {fibArr.push(x)}
        else {
            let fib = a + b
            fibArr.push(fib)
            a = b
            b = fib
        }
    }
    return fibArr
}

clog(fibs(4))

clog("Fibonacci Recursion")

function fibsRec(num, resArr) {
    console.log("This was printed recursively")
    if (num === 0) { return [0] }
    if (num === 1) { return [0, 1] } 
    let arr = fibsRec(num - 1)

    return  [...arr, arr[num-1] + arr[num - 2]]  
}

clog(fibsRec(8))

clog("Merge Sort")

function mergeSort(arr){

    let length = arr.length
    if ( length <= 1 ) { return arr }
    let middleIndex = Math.floor(length / 2)
    let left = arr.slice(0, middleIndex)
    let right = arr.slice(middleIndex, length)

    left = mergeSort(left) 
    right = mergeSort(right)

    function merge(leftArr, rightArr) {
        let result = []
        let x = 0
        let z = 0

        while ( x < leftArr.length && z < rightArr.length) {
            if (leftArr[x] < rightArr[z]) {
                result.push(leftArr[x])
                x += 1
            } 
            else {
                result.push(rightArr[z])
                z += 1
            }
        }
       return result.concat(leftArr.slice(x)).concat(rightArr.slice(z))
    }
    return merge(left, right)
}

clog( mergeSort([3, 2, 1, 13, 8, 5, 0, 1]) )