class Node{
    constructor(data){
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class CircularDoublyLL{
    constructor(head = null){
        this.head = head
    }

    insertAtEnd(data){
        const temp = new Node(data);
        
        if(this.head === null){
            this.head = temp;
            temp.next = temp;
            temp.prev = temp;
            return
        }

        let t1 = this.head;

        while(t1.next !== this.head){
            t1 = t1.next;
        }

        temp.next = t1.next;
        temp.prev = t1;
        t1.next = temp;
        this.head.prev = temp;
        return
    }

    insertAtBeg(data){
        const temp = new Node(data);

        if(this.head === null){
            this.head = temp;
            temp.next = temp;
            temp.prev = temp;
        }else{
            temp.next = this.head;
            temp.prev = this.head.prev;
            this.head.prev.next = temp;
            this.head.prev = temp;
            this.head = temp;
        }

        return 

    }

    insertAtMid(data, insertAfter){
        const temp = new Node(data);

        let t1 = this.head;

        while(t1.next !== this.head){
            if(t1.data === insertAfter){
                temp.next = t1.next;
                t1.next.prev = temp;
                temp.prev = t1;
                t1.next = temp;
                return;
            }
            t1 = t1.next;
        }
        if(t1.data === insertAfter){
            temp.next = this.head;
            temp.prev = t1;
            this.head.prev = temp;
            t1.next = temp;
        }
        return;
    }

    deleteNode(data){
        let t1 = this.head;

        if(this.head.data === data){
            this.head.prev.next = this.head.next;
            this.head.next.prev = this.head.prev;
            this.head = this.head.next;
            return ;
        }
        while(t1.next !== this.head){
            if(t1.data === data){
                t1.next.prev = t1.prev;
                t1.prev.next = t1.next;
                return 
            }
            t1 = t1.next
        }

        if(t1.data === data){
            t1.prev.next = this.head;
            this.head.prev = t1.prev;
        }
        return;
    }

    printCircularDoublyLL(){
        let t1 = this.head;

        while(t1.next !== this.head){
            console.log(t1.data);
            t1 = t1.next
        }
        console.log(t1.data);
        return 
    }
}

const obj = new CircularDoublyLL();

obj.insertAtEnd(10)
obj.insertAtEnd(20)
obj.insertAtEnd(30)
obj.insertAtEnd(40)
obj.insertAtBeg(5)
obj.insertAtMid(45,40)
obj.deleteNode(46)

obj.printCircularDoublyLL()
