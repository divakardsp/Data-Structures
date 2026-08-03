class Node{
    constructor(data, next = null){
        this.data = data;
        this.next = next
    }
}

class LinkedList{
    constructor(head = null){
        this.head = head
    }

    insertAtEnd(data){
        const t1 = new Node(data);
        if(this.head !== null){
            let temp = this.head;

            while(temp.next != null){
                temp = temp.next;
            }

            temp.next = t1;
            return
        }

        this.head = t1
    }

    insertAtBeg(data){
        const temp = new Node(data);
        temp.next = this.head;
        this.head = temp;
    }

    insertAtMid(data, insertAfter){
        const temp = new Node(data);

        let t1 = this.head;
        while(t1.next !== null){
            if(t1.data === insertAfter){
                temp.next = t1.next;
                t1.next = temp;
                break;
            }
            t1 = t1.next;
        }
    }

    deleteNode(data){
        let t1 = this.head;
        let prev = t1
        if(t1.data === data){
            this.head = t1.next
        }
        while(t1.next !== null){
            if(t1.data === data){
                prev.next = t1.next;
                break
            }else{
                prev = t1;
                t1 = t1.next
            }
        }

        if(t1.data === data){
            prev.next = null
        }
    }

    

    printLinkedList(){
        let temp = this.head;
        while(temp.next !== null){
            console.log(temp.data)
            temp = temp.next;
        }
        console.log(temp.data)
    }
}

const obj = new LinkedList();

obj.insertAtEnd(10)
obj.insertAtEnd(20)
obj.insertAtEnd(30)
obj.insertAtBeg(5)
obj.insertAtMid(25, 20);
obj.deleteNode(5)
obj.printLinkedList()