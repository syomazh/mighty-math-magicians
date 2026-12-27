This is a nice combinatorial construction — let me work through it carefully, flag the gaps, and then address the nonrational extension and the characterization question.

## 1. Setting and the construction

**Setup.** Fix a multiset of arities $\{d_1,\dots,d_n\}$ with $d_i \ge 1$, and let $m = 1 + \sum_{i=1}^n (d_i - 1)$ be the leaf count. So the enumerated trees are plane trees with $n$ internal vertices carrying *this fixed arity multiset*, and the total tree is a **full** (or "simply generated") plane tree with $n+m$ nodes, $n$ internal and $m$ leaves.

**Step 1 (forget arities in preorder).** Walk the tree in preorder; record internal vertices as $I$ and leaves as $L$. You get a word $w \in \{I,L\}^{n+m}$ with $n$ $I$'s and $m$ $L$'s. This word *is* determined by the tree, and conversely the tree is determined by $w$ together with the assignment of the arity multiset to the $n$ internal positions.

Actually this is a standard Łukasiewicz bijection: **the preorder $I/L$-word determines the plane tree shape uniquely**, and the arities are an extra label. So the tree is (word, arity assignment). Good.

**Step 2 (cyclic necklace).** Forget the linear order and keep only the *cyclic* word $C \in \{I,L\}^{n+m}/\mathbb{Z}_{n+m}$. Two trees in the same orbit under "cyclically shift the word and read off the tree" have the same necklace.

**Step 3 (Dyck frame).** Inside the necklace, select a canonical representative — a "balanced rational Dyck frame." The rational Dyck path convention (Bizley / Anderson): with $I$ = step East, $L$ = step North (say), a word with $n$ $I$'s and $m$ $L$'s is a **rational $(n,m)$-Dyck path** if it stays weakly above the diagonal from $(0,0)$ to $(n,m)$. In each cyclic necklace (when $\gcd(n,m)=1$, the necklace is primitive and there's a unique cyclic shift that is $(n,m)$-Dyck), so this gives a canonical cut. That's the "anchor."

**Step 4 (permute arities).** Now take the anchored word and assign the arity multiset to the $n$ $I$-positions in all distinct ways. Each gives a tree via Łukasiewicz (the preorder word + arities $\to$ unique tree).

**Step 5 (the claim).** The claim is that in *each* cyclic orbit, exactly one assignment produces a tree whose preorder word is the **signature** $s$, where
$$
s_i = \left\lceil \frac{i\,m}{n}\right\rceil - \left\lfloor \frac{(i-1)\,m}{n}\right\rfloor .
$$

## 2. What the signature actually is

Let me decode $s$. Write the $n+m$ positions $1,\dots,n+m$ along the path from $(0,0)$ to $(n,m)$; the path is a staircase determined by whether the $j$-th step is North ($L$) or East ($I$). The standard **Christoffel / lower-mechanical word** of slope $m/n$ is: the $j$-th step is North iff
$$
\left\lfloor \frac{j\,m}{n+m}\right\rfloor > \left\lfloor \frac{(j-1)\,m}{n+m}\right\rfloor.
$$
That's the balanced word.

But your $s_i$ is indexed by $i = 1,\dots,n$ (internal positions), not by $j=1,\dots,n+m$ (all positions). So $s_i \in \{0,1,\dots\}$ counts the number of $L$'s "belonging to" the $i$-th $I$. Concretely: in the balanced word, the $L$'s are distributed among the $n$ $I$'s as evenly as possible — the $i$-th $I$ is followed (or preceded) by between $\lfloor m/n\rfloor$ and $\lceil m/n\rceil$ leaves. And indeed
$$
\sum_{i=1}^n s_i = \left\lceil \frac{n m}{n}\right\rceil - \left\lfloor 0\right\rfloor = m,
$$
and each $s_i \in \{\lfloor m/n \rfloor, \lceil m/n\rceil\}$. So $s$ is exactly the **balanced distribution of $m$ leaves among $n$ internal slots**.

**Crucial observation:** $s_i$ is a *leaf count per internal vertex*, i.e. it is a **sequence of arities of a plane tree in preorder**: the tree whose preorder is "internal vertex with $s_i$ children" is (up to the tree structure) the tree in which every internal vertex carries arity $s_i$. Wait — careful. $s_i$ = number of leaves *associated* with the $i$-th internal vertex in the balanced (Christoffel) word. If the balanced word is $I^{a_0} L^{b_0} I^{a_1} L^{b_1}\cdots$ then the "arity" of the $i$-th $I$ in the natural Łukasiewicz reading is *the number of children it has in the tree*, not the number of leaves after it. So $s$ is *not directly* the arity sequence of a tree.

Let me re-read the claim. The claim is: among the $n!/(\text{multiset})$ arity assignments to the anchored word, **exactly one** yields a tree whose preorder internal-position leaf-counts equal $s$. Equivalently: exactly one arity assignment makes the tree's preorder $I/L$ word *equal to the balanced Christoffel word*.

## 3. Verifying the one-hit claim

**Key fact.** Fix a necklace $C$ (a cyclic $I/L$ word with $n$ $I$'s, $m$ $L$'s, $\gcd(n,m)=1$). Among all $n+m$ cyclic shifts of $C$, exactly one is the balanced (Christoffel) word $W^*$ — this is the standard uniqueness of the $(n,m)$-Dyck representative, and $W^*$ is *the* Christoffel word of slope $m/n$ up to the convention. Moreover $W^*$ is characterized as the *unique* shift that stays weakly above the diagonal.

Now: the tree's preorder $I/L$ word is $W^*$ **iff** the anchored cyclic representative *is* $W^*$ (since anchoring picks a unique shift, and the tree word must equal the anchored word). But the anchored word depends only on $C$, not on the arity assignment! So:

- **If the anchor of $C$ is $W^*$:** *every* arity assignment to the anchored word gives a tree whose preorder word is $W^*$, hence whose leaf-count-per-internal-position is $s$. That's *all* assignments, not one.
- **If the anchor of $C$ is not $W^*$:** *no* assignment gives preorder word $W^*$.

So the "one hit" claim, as literally stated, is **false** — you get "all or nothing," not "exactly one." The arity assignment never changes the $I/L$ word.

Let me reconsider — maybe the intended claim is different. Perhaps the orbit is over *both* cyclic shifts and arity assignments, i.e. the group $(\mathbb{Z}_{n+m}) \times S$ acting on (tree), and the "one hit" is: exactly one *shift-plus-assignment* pair gives a tree in the target class (balanced word + signature). That is true and is essentially the standard "unique Dyck rotation" fact: the orbit under cyclic shift contains exactly one balanced word, and then *the arity assignment is forced* if the signature specifies the arity at each internal position. Indeed:

**Corrected claim.** Given a fixed arity multiset and $n,m$ coprime, the set of plane trees with that multiset decomposes into cyclic-shift orbits; the map "tree $\mapsto$ (cyclic necklace of its preorder word, arity assignment relative to a fixed labeling of the necklace's $I$-positions)" is a bijection; and the trees whose preorder word is the balanced Christoffel word are in bijection with arity assignments (all of them). So if you further restrict to *one specific* arity sequence (e.g. the signature $s$), then in each orbit at most one tree hits it, and it hits iff the orbit's necklace contains the balanced word *with that arity sequence* in the anchor position.

That last clause is the real content, and it's a statement about *which* necklaces admit the signature. The answer is: the necklace must be the Christoffel necklace AND the signature must be a permutation of the arity multiset. Since the signature is a specific balanced sequence of integers summing to $m$, this requires the arity multiset to be exactly the multiset $\{\lfloor m/n\rfloor, \lceil m/n\rceil\}$ with the obvious multiplicities. **For general arity multisets this fails** — e.g. $n=2, m=4$ (not coprime anyway), or $n=3$, arities $\{1,1,3\}$, $m = 1 + 0+0+2 = 3$: signature for $(3,3)$ is $(1,1,1)$, which is not a permutation of $\{1,1,3\}$. So no tree in any orbit hits the signature.

So the construction only "works" when the arity multiset coincides with the balanced signature — which defeats the purpose of permuting arities. I think the intended statement must be about **the pattern of leaf counts, not the arities**, or the arities are being conflated with leaf counts.

## 4. Likely intended reading

I suspect the intended bijection is the classical one:

> **Plane trees with $n$ internal nodes and prescribed arity multiset $\leftrightarrow$ (cyclic $I/L$ necklace with $n$ $I$'s, $m$ leaves, $\gcd = 1$) $\times$ (arity assignment), modulo the cyclic action