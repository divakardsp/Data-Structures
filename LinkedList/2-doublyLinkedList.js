class Node{
    constructor(data){
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}

class DoublyLinkedList{
    constructor(head = null){
        this.head = head;
    }

    insertAtEnd(data){
        const temp = new Node(data);

        if(this.head === null){
            this.head = temp;
            return
        }
        
        let t1 = this.head;
        while(t1.next !== null){
            t1 = t1.next;
        }

        temp.prev = t1
        t1.next = temp;
        return 
    }

    insertAtBeg(data){
        const temp = new Node(data);

        if(this.head === null){
            this.head = temp;
            return 
        }
        temp.next = this.head;
        this.head.prev = temp;
        this.head = temp;
        return 
    }

    insertAtMid(data, insertingAfter){
        const temp = new Node(data)
        let t1 = this.head;
        while(t1.next !== null){
            if(t1.data === insertingAfter){
                temp.next = t1.next;
                t1.next.prev = temp;

                temp.prev = t1
                t1.next = temp;
                break
            }
            t1 = t1.next
        }

        t1.next = temp;
        temp.prev = t1;
        return 
    }

    deleteNode(data){
        let t1 = this.head;

        if(this.head.data === data){
            this.head.next.prev = null;
            this.head = this.head.next;
            return 
        }

        while(t1.next !== null){
            if(t1.data === data){
                t1.prev.next = t1.next;
                t1.next.prev = t1.prev;
                return 
            }
            t1 = t1.next;
        }

        if(t1.data === data){
            t1.prev.next = null;
        }
        return 
    }

    printDoublyLinkedList(){
        let t1 = this.head;
        while(t1.next !== null){
            console.log(t1.data);
            t1 = t1.next;
        }

        console.log(t1.data);
        return 
    }

}

const obj = new DoublyLinkedList();

obj.insertAtEnd(10);
// obj.insertAtEnd(20);
// obj.insertAtEnd(30);
// obj.insertAtEnd(40);
// obj.insertAtBeg(5)
// obj.insertAtMid(8,5)
// obj.deleteNode(31)

obj.printDoublyLinkedList()