function mergeSort(arr) {
    divide(arr, 0, arr.length-1)
}

function divide(arr, l, r) {
    if (l < r) {
        const m = Math.floor((l + r) / 2);
        divide(arr, l, m);
        divide(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

function merge(arr, l, m, r) {
    const s1 = m - l + 1;
    const s2 = r - (m + 1) + 1;

    const copyLArr = Array.from({ length: s1 }, () => 0);
    const copyRArr = Array.from({ length: s2 }, () => 0);

    for (let i = 0; i < s1; i++) {
        copyLArr[i] = arr[l + i];
    }

    for (let j = 0; j < s2; j++) {
        copyRArr[j] = arr[m + 1 + j];
    }

    let i = 0;
    let j = 0;
    let k = l;

    while (i < s1 && j < s2) {
        if (copyLArr[i] < copyRArr[j]) {
            arr[k] = copyLArr[i];
            i++;
        } else {
            arr[k] = copyRArr[j];
            j++;
        }

        k++;
    }

    while (i < s1) {
        arr[k] = copyLArr[i];
        i++;
        k++;
    }

    while (j < s2) {
        arr[k] = copyRArr[j];
        j++;
        k++;
    }
}

const arr = [64,32,25,45,20,15];
console.log(arr);
mergeSort(arr, );
console.log(arr);
