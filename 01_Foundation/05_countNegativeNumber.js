let arr = [0,4,7,-1,-5,-8];

function countNegativeNumber(arr){
    let negativeNum = 0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]<0){
            negativeNum++;
        }
    }

    return negativeNum;
}

let result = countNegativeNumber(arr);
console.log(result);
