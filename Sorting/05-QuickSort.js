function QuickSort(arr, l, r){
    if(l < r){
        const pivotElementCorrectIndex = partition(arr, l , r)
        QuickSort(arr, l, pivotElementCorrectIndex-1);
        QuickSort(arr, pivotElementCorrectIndex+1, r);
    }
}

function partition(arr, l, r){
    const pivot = arr[l];
    let i = l+1;
    let j = r;
    
    while(true){
        while(i <= j && arr[i] <= pivot){
            i++;
        }

        while(i <= j && arr[j] >= pivot){
            j--;
        }

        if(i < j){
            const temp1 = arr[i];
            arr[i] = arr[j];
            arr[j] = temp1;
        }else{
            break;
        }
    }

    const temp2 = arr[j];
    arr[j] = arr[l];
    arr[l] = temp2;
    return j
}

const arr = [23,45,12,65,34];
console.log(arr);
QuickSort(arr, 0, arr.length-1);
console.log(arr);