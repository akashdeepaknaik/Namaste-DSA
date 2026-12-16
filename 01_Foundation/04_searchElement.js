let arr = [1,2,4,6,8];

function searchElement(arr, num)
{
    for(let i=0; i<arr.length; i++)
    {
        if(arr[i]===num)
        {
            return i;
        }
    }

    return -1;
}

let result = searchElement(arr, 4);
console.log(result);
