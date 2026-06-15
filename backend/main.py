from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: str = Form(...)):
    try:
        data = json.loads(pipeline)

        nodes = data.get("nodes", [])
        edges = data.get("edges", [])

        return {
            "num_nodes": len(nodes),
            "num_edges": len(edges),
            "is_dag": is_dag(nodes, edges),
        }
    except Exception as e:
        return {
            "error": str(e),
            "num_nodes": 0,
            "num_edges": 0,
            "is_dag": False,
        }


def is_dag(nodes, edges):
    graph = {}
    visited = {}
    recursion_stack = {}

    for node in nodes:
        node_id = node.get("id")
        graph[node_id] = []
        visited[node_id] = False
        recursion_stack[node_id] = False

    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")

        if source not in graph:
            graph[source] = []
            visited[source] = False
            recursion_stack[source] = False

        if target not in graph:
            graph[target] = []
            visited[target] = False
            recursion_stack[target] = False

        graph[source].append(target)

    def has_cycle(node):
        visited[node] = True
        recursion_stack[node] = True

        for neighbor in graph.get(node, []):
            if not visited.get(neighbor, False):
                if has_cycle(neighbor):
                    return True
            elif recursion_stack.get(neighbor, False):
                return True

        recursion_stack[node] = False
        return False

    for node in graph:
        if not visited.get(node, False):
            if has_cycle(node):
                return False

    return True
