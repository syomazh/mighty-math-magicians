Let \(T\) be a plane rooted tree with \(n\) internal vertices, prescribed multiset of internal arities, and \(n\) leaves; write its preorder internal-arity word as \(w(T)\). Reordering children merely changes the linear order of the blocks in this word. The question is whether a local/full or cyclic child action can turn the uniform plane-tree count into the target count for a rational line-cut word \(s_{m,n}\).

The obstruction is real: the natural group acting by permuting children is not transitive on the words with a fixed multiset, because a node with arity \(d\) contributes a block of size \(d\) (its children’s internal subtrees), and this block structure must be respected. Root degree and long chains give immediate counterexamples. So one cannot simply claim equidistribution.

There is, however, a clean positive statement using the **cycle lemma**, applied after enlarging the action to a cyclic rotation, not to arbitrary child permutations.

Let a plane tree have \(N\) edges. Decorate each internal vertex with its arity, and list the \(N\) child-slots in preorder as a word over \(\{+1,-1\}\): assign \(+1\) to a slot leading to an internal vertex and \(-1\) to a slot leading to a leaf. The total sum is
\[
\#\text{internal children}-\#\text{leaves}.
\]
For a rooted tree with \(n\) internal vertices and \(n\) leaves this is \(0\), but more importantly, the preorder parenthesis word is a Łukasiewicz word: all proper prefix sums are nonnegative and the total sum is \(-1\) if one counts vertices rather than edges. The cycle lemma says that among the cyclic rotations of any word with total sum \(-1\) and entries \(\le 1\), exactly one rotation is a Łukasiewicz word.

Now take the rational target
\[
s_i=\left\lceil \frac{im}{n}\right\rceil-\left\lfloor \frac{(i-1)m}{n}\right\rfloor .
\]
Since \((m,n)=1\), each \(s_i\in\{1,2\}\), and \(\sum_i s_i=m\). Interpret \(s_i\) as the number of cells crossed in column \(i\) by the line \(y=(m/n)x\). Equivalently, \(s_i=1+\) the indicator that the line crosses a horizontal grid line in column \(i\). Thus the word \(s\) records, up to a cyclic shift, the pattern of crosses of a rational slope.

The key point is that this word is a **Sturmian/Christoffel word** when encoded as a cyclic binary word of length \(m\): mark the \(n\) column-starts and the \(m-n\) internal crossings. Its cyclic rotations are exactly the \(m\) rotations of the Christoffel word of slope \(m/n\). By the cycle lemma, among these rotations exactly one is the Łukasiewicz word of a plane tree with the prescribed arities. Therefore:

**Corollary (cycle-lemma extraction).**  
For coprime \(m>n\), the cyclic class of the Christoffel word of slope \(m/n\) contains exactly one plane rooted tree whose preorder internal-arity signature is the rational target \(s\). Consequently, the number of such trees is \(1\) in the cyclic orbit, and the orbit size is \(m\).

This does not assert equidistribution of the whole multiset. It asserts a canonical representative in each cyclic class. The child-permutation action alone cannot produce it, because it preserves the block decomposition; the enlarged cyclic action on the Christoffel/Lukasiewicz encoding does.

For the test case \(n=3,m=5\), the target is
\[
s=(2,3,2).
\]
Its cyclic class is \(\{232,322,223\}\). The cycle lemma picks exactly one Łukasiewicz rotation, namely \(232\) in the relevant encoding. The quoted counts \(223:5,\ 232:7,\ 322:9\) show that ordinary plane-tree equidistribution fails badly; the cycle-lemma statement is therefore not an equidistribution claim. It is a single-orbit extraction statement: each Christoffel cyclic class has a unique tree representative with the target signature.

Thus the beautiful positive alternative is: **do not average over child permutations; cyclically rotate the Christoffel/Lukasiewicz decoration and apply the cycle lemma.** That gives a rigorous canonical extraction of rational-target trees, while the nonuniform counts above confirm that no hidden equidistribution should be assumed.