class GraphUsingList{
    constructor(){
        this.adjList = new Map();
    }

    addVertex(vertex){
        if(!this.adjList.has(vertex)){
            this.adjList.set(vertex, []);
        }
    }

    addEdge(src, dest){
        this.addVertex(src);
        this.addVertex(dest);

        //if GRAPH: Directed Graph
        //this.adjList.get(src).push(dest);
        
        //if GRAPH: Undirected Graph add this line
        //this.adjList.get(dest).push(src);

        //We will consider the graph is undirected
        this.adjList.get(src).push(dest);
        this.adjList.get(dest).push(src);
    }

    printGraph(){
        for(const [vertex, destinations] of this.adjList){
            console.log(`${vertex} -> ${destinations.join(", ")}`)
        }
    }
}

const g = new GraphUsingList();
g.addEdge(1,2);
g.addEdge(2,3);
g.addEdge(2,4);
g.addEdge(1,4);
g.addEdge(3,4);
g.addEdge(3,5);
g.addEdge(4,5);
g.printGraph();