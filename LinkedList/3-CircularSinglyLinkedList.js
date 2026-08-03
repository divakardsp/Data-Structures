class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class CircularSinglyLL {
    constructor() {
        this.head = null;
    }

    insertAtEnd(data) {
        const temp = new Node(data);

        if (this.head === null) {
            this.head = temp;
            temp.next = this.head;
            return;
        }

        let t1 = this.head;
        while (t1.next != this.head) {
            t1 = t1.next;
        }
        t1.next = temp;
        temp.next = this.head;
        return;
    }

    insertAtBeg(data) {
        const temp = new Node(data);

        if (this.head === null) {
            this.head = temp;
            temp.next = this.head;
            return;
        }
        let t1 = this.head;
        while (t1.next !== this.head) {
            t1 = t1.next;
        }

        t1.next = temp;
        temp.next = this.head;
        this.head = temp;
        return;
    }

    insertAtMid(data, insertAfter) {
        const temp = new Node(data);

        let t1 = this.head;
        while (t1.next !== this.head) {
            if (t1.data === insertAfter) {
                temp.next = t1.next;
                t1.next = temp;
                return;
            }
            t1 = t1.next;
        }

        if (t1.data === insertAfter) {
            temp.next = this.head;
            t1.next = temp;
        }
        return;
    }

    deleteNode(data) {
        let t1 = this.head;
        let prev = t1;

        if (this.head.data === data) {
            while (t1.next != this.head) {
                t1 = t1.next;
            }

            t1.next = this.head.next;
            this.head = this.head.next;
            return;
        }

        while (t1.next !== this.head) {
            if (t1.data === data) {
                prev.next = t1.next;
                return;
            }
            prev = t1;
            t1 = t1.next;
        }

        if (t1.data === data) {
            prev.next = this.head;
        }

        return;
    }

    printCircularSLL() {
        let t1 = this.head;
        while (t1.next != this.head) {
            console.log(t1.data);
            t1 = t1.next;
        }
        console.log(t1.data);
    }
}

const obj = new CircularSinglyLL();
obj.insertAtEnd(10);
obj.insertAtEnd(20);
obj.insertAtEnd(30);
obj.insertAtEnd(40);
obj.insertAtBeg(5);
obj.insertAtMid(35, 30);
obj.deleteNode(40);

obj.printCircularSLL();
