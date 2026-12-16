let arr = [1,2,3,4,5,6,10,300];

function largestNumber(arr){

    let largestNumber = -Infinity;

    for(let i=0;i<arr.length; i++)
    {
        if(arr[i]>largestNumber)
        {
            largestNumber = arr[i];
        }
    }

    return largestNumber;
}

let result = largestNumber(arr);
console.log(result);

// Infinity & -Infinity
// why we took -Infinity
// All numbers we comparing is the larger number than -infinity