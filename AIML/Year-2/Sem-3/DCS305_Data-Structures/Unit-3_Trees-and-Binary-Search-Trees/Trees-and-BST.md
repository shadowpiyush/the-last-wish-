# Trees and Binary Search Trees

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS305` — Data Structures
> - **Unit:** Unit 3 — Trees and Binary Search Trees
> - **Topic:** Binary trees, traversals, BST operations, AVL rotations, binary heaps and heapify
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A **tree** organizes data hierarchically without cycles, with one designated root and every other node having a unique parent. In a **binary tree**, each node has at most two children (left and right). **Traversals** visit nodes in defined orders: depth-first (**preorder** Root-L-R, **inorder** L-Root-R, **postorder** L-R-Root) and breadth-first (**level-order** via a queue).

A **Binary Search Tree (BST)** adds an ordering invariant: keys in the left subtree are strictly smaller than the node's key, and keys in the right subtree are larger. An inorder traversal therefore emits keys in sorted order. Unfortunately, inserting already-sorted keys degenerates a BST into a linked list of height $O(n)$.

An **AVL tree** prevents skew by enforcing a **balance factor** $BF(v) = h(\text{left}) - h(\text{right}) \in \{-1, 0, +1\}$ at every node, repairing violations with single (`LL`, `RR`) or double (`LR`, `RL`) rotations. A **binary heap** is a *complete* binary tree stored in an array satisfying the heap-order property (parent $\ge$ children for a max-heap), making it ideal for priority queues.

| Structure | Search | Insert | Delete | Height Bound |
| :--- | :--- | :--- | :--- | :--- |
| Unbalanced BST | $O(h)$ / worst $O(n)$ | $O(h)$ | $O(h)$ | $n - 1$ |
| AVL Tree | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $\le 1.44 \log_2(n+2)$ |
| Binary Max-Heap | $O(n)$ | $O(\log n)$ | $O(\log n)$ (max) | $\lfloor \log_2 n \rfloor$ |

```mermaid
flowchart TD
    A["30 (BF=+2)"] --> B["20 (BF=+1)"]
    B --> C["10 (LL Case)"]
    A --> R["Right Rotate at 30"]
    R --> B2["20"]
    B2 --> C2["10"]
    B2 --> A2["30"]
```

---

## 2. Standard Formulas, Algorithms & Code

For a binary tree with $n$ nodes, height $h$ (root at height 0), and $L$ leaf nodes:

$$\text{Max nodes at level } k = 2^k, \qquad n_{\max} = 2^{h+1} - 1, \qquad h_{\min} = \lfloor \log_2 n \rfloor$$

In a 0-indexed array representation of a binary heap, node $i$ has:

$$\text{parent}(i) = \left\lfloor \frac{i - 1}{2} \right\rfloor, \qquad \text{left}(i) = 2i + 1, \qquad \text{right}(i) = 2i + 2$$

Building a heap bottom-up via `sift_down` takes $O(n)$ time (not $O(n \log n)$) because most nodes sit near the bottom.

```python
def sift_down(arr, n, i):
    largest = i
    left, right = 2 * i + 1, 2 * i + 2
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        sift_down(arr, n, largest)

def build_max_heap(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(arr, n, i)
    return arr
```

---

## 3. Original Worked Examples & Practice Questions

### Solved Example 1: Reconstructing a Tree from Traversals
**Problem:** Given Preorder `A B D E C F` and Inorder `D B E A F C`, find the Postorder traversal.  
**Solution:** Preorder starts with `A`, so `A` is root. In Inorder, `{D, B, E}` lie left of `A` and `{F, C}` lie right.
- Left subtree: Preorder `B D E`, Inorder `D B E` → root `B`, left `D`, right `E`.
- Right subtree: Preorder `C F`, Inorder `F C` → root `C`, left `F`.
Reading L-R-Root gives Postorder: **`D E B F C A`**.

### Solved Example 2: AVL Double Rotation (LR Case)
**Problem:** Insert `10, 30, 20` sequentially into an empty AVL tree.  
**Solution:** After inserting `20`, node `10` has $BF = -2$ and its right child `30` has $BF = +1$ (RL case). First right-rotate at `30` to get `10 -> 20 -> 30`. Then left-rotate at `10`. Final balanced tree: root `20`, left `10`, right `30` (all $BF = 0$).

### Practice Questions
1. Build a max-heap from `[4, 1, 3, 2, 16, 9, 10, 14, 8, 7]` using bottom-up `sift_down`, showing the array after each swap.
2. Delete node `50` (which has two children) from a BST by replacing it with its inorder successor; verify the BST invariant remains intact.
3. Insert `50, 25, 75, 10, 30, 20` into an empty AVL tree and label each rotation performed.
4. Prove that a full binary tree with $I$ internal nodes always contains $L = I + 1$ leaf nodes.

---

## 4. Quick Revision Summary

- **Inorder** of a BST is always sorted; **Preorder/Postorder + Inorder** uniquely determines a binary tree (Preorder + Postorder alone does not, in general).
- AVL balance factor violations: `LL`→Right, `RR`→Left, `LR`→Left-then-Right, `RL`→Right-then-Left.
- Bottom-up `build_heap` runs in $O(n)$, while inserting $n$ elements one by one takes $O(n \log n)$.
- **Common exam pitfalls:** Confusing height (number of edges) with depth/level conventions; forgetting to update node heights bottom-up after AVL rotation; treating a heap as globally sorted (only parent-child order holds).

---

## 5. References & Further Reading

- [Open Data Structures — Binary Trees & Heaps](https://opendatastructures.org)
- [MIT OpenCourseWare — Balanced Search Trees & Heaps](https://ocw.mit.edu)
- [NPTEL — Data Structures Using Trees](https://nptel.ac.in)
