class Node{
    constructor(data){
        this.data = data;
        this.right = null;
        this.left = null;
    }
}

function insert(root, value){
    if(root === null){
        return new Node(value)
    }
    if(root.data === value){
        return root
    }
    if(root.data < value){
        root.right = insert(root.right, value)
    }else{
        root.left = insert(root.left, value)
    }
    return root;
}

function Inorder(root){
    if(root !== null){
        Inorder(root.left)
        console.log(root.data)
        Inorder(root.right)
    }
}

function InordeSuccessor(root){
    root = root.right;
    while(root && root.left !== null){
        root = root.left;
    }
    return root;
}

function deleteNode(root, value){
    if(root === null){
        return root;
    }else if(root.data > value){
        root.left = deleteNode(root.left, value)
    }else if(root.data < value){
        root.right = deleteNode(root.right, value)
    }else{
        if(root.left === null){
            return root.right;
        }
        if(root.right === null){
            return root.left;
        }else{
            const succ = InordeSuccessor(root);
            root.data = succ.data;
            root.right = deleteNode(root.right, succ.data)
        }
    }

    return root;
}


let root = insert(null, 20)
root = insert(root, 30)
root = insert(root, 15)
root = insert(root, 40)
root = insert(root, 25)

Inorder(root)
console.log("After Deletion")
deleteNode(root, 40)
Inorder(root)


