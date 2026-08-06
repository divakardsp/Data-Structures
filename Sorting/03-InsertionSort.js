function InsertionSort(arr){
    const len = arr.length;

    for (let i = 1; i < len; i++ ){
        const key = arr[i];
        let j = i-1;
        while(j >= 0 && key < arr[j]){
            arr[j+1] = arr[j];
            j = j - 1; 
        }
        arr[j+1] = key;
    }
}

const arr = [64, 32, 25, 45, 20, 15];
InsertionSort(arr);
console.log(arr);