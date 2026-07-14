function maxNum(arr){
    let max=-Infinity;
    for(let i =  0; i < arr.length; i++){
        if(arr[i] > max){
            max = arr[i];
        }else{
            continue;
        }
    }
    return max;
}

console.log(maxNum([1, 3, 7, 2, 4]));