class GraphUsingMatrixRepresentation {
    constructor(vertex) {
        this.mat = Array.from({ length: vertex }, () => Array(vertex).fill(0));
        this.size = vertex;
    }

    addEdge(src, dest) {
        // //if GRAPH: Directed Graph
        // this.mat[src][dest] = 1;

        // //if GRAPH: Undirected Graph add this line
        // this.mat[dest][src] = 1;

        // //if GRAPH: Weighted Graph
        // this.mat[src][dest] = weight;

        //We will consider the graph is undirected
        if (0 <= src < this.size && 0 <= dest < this.size) {
            this.mat[src][dest] = 1;
            this.mat[dest][src] = 1;
        } else {
            console.log("Invalid Edge");
        }
    }

    printGraph() {
        for (const row of this.mat) {
            console.log(row.join("  "));
        }
    }

    dfs(src){
        const visited = Array.from({length: this.size}, () => (false));
        const stack = [src];
        while(stack.length > 0){
            const v = stack.pop();
            if(!visited[v]){
                process.stdout.write(v + " ");
                visited[v] = true;
            }

            for(let i = 0; i < this.size; i++){
                if(this.mat[v][i] === 1 && visited[i] === false){
                    stack.push(i);
                }
            }
        }
    }

    bfs(src){
        const visited = Array.from({length: this.size}, ()=> false);
        const queue = [src];
        while(queue.length > 0){
            const v = queue.shift();
            if(!visited[v]){
                process.stdout.write(v + " ");
                visited[v] = true;
            }

            for(let i = 0; i< this.size; i++){
                if(this.mat[v][i] === 1 && visited[i]=== false){
                    queue.push(i);
                }
            }
        }
    }

}

const G = new GraphUsingMatrixRepresentation(6);
G.addEdge(0, 1);
G.addEdge(0, 2);
G.addEdge(2, 3);
G.addEdge(3, 5);
G.addEdge(2, 4);
G.addEdge(4, 5);
G.printGraph();
console.log("DFS Traversal: ");
G.dfs(0)
console.log("\nBFS Traversal: ");
G.bfs(0);
