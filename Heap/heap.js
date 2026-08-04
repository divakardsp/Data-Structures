// 1-based indexing -> left child = 2*i
//                  -> right child = 2*i + 1
//                  -> parent = Math.floor(i/2)
//                  -> leafNode -> ((n/2)+1)node to nth node;

function swap(arr, a, b){
    const temp = arr[a];
    arr[a] = arr[b];
    arr[b] = temp;
}

class Heap {
    constructor(arr = [-1]) {
        this.arr = arr;
        this.size = 0;
    }

    insert(val) {
        //TC -> O(logn)
        /*
            INSERTING IN HEAP:
            Add new value in the last of the arrray
            Take that new added node to its correct position by comparing it with its parent and swapping if needed.
        */

        this.size++;
        let index = this.size;
        this.arr[index] = val;

        while (index > 1) {
            let parent = Math.floor(index / 2);
            if (this.arr[parent] < this.arr[index]) {
                const temp = this.arr[parent];
                this.arr[parent] = this.arr[index];
                this.arr[index] = temp;

                index = parent;
            } else {
                return;
            }
        }
    }

    delete() {
        /*
            DELETION:
                Always Root node will be deleted
                Swap root node data with last node
                Delete last node now
                Again verify and propagate new root node to its correct position 
                If not valid satisfy heap condition by comparing childs
        */

        if(this.size === 0){
            return;
        }

        const lastIndex = this.size;
        this.arr[1] = this.arr[lastIndex];
        this.arr.pop();
        this.size--;

        let i = 1;
        while(true){
            let largest = i
            const leftChildIndex = 2*i;
            const rightChildIndex = 2*i + 1;

            if(leftChildIndex <= this.size && this.arr[largest] < this.arr[leftChildIndex] ){
                largest = leftChildIndex;

            }

            if(rightChildIndex <= this.size && this.arr[largest] < this.arr[rightChildIndex]){
                largest = rightChildIndex;
            }

            if(largest === i){
                break;
            }

            swap(this.arr ,largest, i);

            i = largest;

        }
    }


    printHeap() {
        for (let i = 1; i < this.arr.length; i++) {
            process.stdout.write(this.arr[i] + " ");
        }
    }
}

function heapify(arr){
    /*
        Leaf node are from (n/2)+1 to n node
        So we will start from (n/2)th node and go to 1st node and check if the heap condition is satisfied or not
        If not then we will swap the node with its largest child and again check for that child node if it satisfies the heap condition or not
    */

        const n = arr.length-1;

        for(let i = Math.floor(n/2); i > 0; i-- ){
            let current = i
            

            while(true){
                console.log('Infinite')
                let largest = current;
                const leftChildIndex = 2*current;
                const rightChildIndex = 2*current + 1;

                if(leftChildIndex <= arr.length && arr[leftChildIndex] > arr[largest]){
                    largest = leftChildIndex;
                }

                if(rightChildIndex <= arr.length && arr[rightChildIndex] > arr[largest] ){
                    largest = rightChildIndex;
                }

                if(largest === current){
                    break;
                }

                swap(arr, current, largest);
                current = largest;
            }

        }
}

// const h = new Heap();
// h.insert(50);
// h.insert(55);
// h.insert(53);
// h.insert(52);
// h.insert(54);
// h.delete();
// h.printHeap();


const arr = [-1, 54,53,55,52,50];
heapify(arr);

for(let i = 1; i < arr.length; i++){
    process.stdout.write(arr[i]+ " ")
}
