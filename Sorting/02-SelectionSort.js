function selectionSort(arr){
    const len = arr.length;

    for(let i = 0; i < len; i++){
        let minIndex = i;
        for(let j = i; j < len; j++){
            if(arr[j+1] < arr[minIndex]){
                minIndex = j+1;
            }
        }

        const temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}

const arr = [64, 32, 25, 45, 20, 15];
selectionSort(arr);
console.log(arr);