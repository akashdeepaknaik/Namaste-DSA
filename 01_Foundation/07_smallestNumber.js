let arr = [10,3,5,7,8,1,0];

function findSmallestNumber(arr){

    let smallestNumber = Infinity;

    for(let i=0; i<arr.length; i++)
    {
        if(arr[i]<smallestNumber)
        {
            smallestNumber = arr[i];
        }
    }

    return smallestNumber;
}

let result = findSmallestNumber(arr);
console.log(result);
