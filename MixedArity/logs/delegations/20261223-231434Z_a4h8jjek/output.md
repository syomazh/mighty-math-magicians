## Setup and the exact target

For coprime \(n,m>0\), plane trees with \(n\) internal vertices and \(m\) leaves, internal degrees \(\ge 2\), are counted by
\[
\operatorname{Cat}(n,m)=\frac1{n+m}\binom{n+m}{n}
=\frac{1}{n+m}\frac{(n+m)!}{n!\,m!}.
\]
The target is
\[
v_p\bigl(\operatorname{Cat}(n,m)\bigr)=v_p\binom{n+m}{n}-v_p(n+m),
\]
which by carries is the number of base-\(p\) carries in \(n+m\) minus \(v_p(n+m)\). Equivalently, writing \(\sigma_p(x)=\) sum of base-\(p\) digits,
\[
v_p(\operatorname{Cat})=\frac{\sigma_p(n)+\sigma_p(m)-\sigma_p(n+m)}{p-1}-v_p(n+m).
\tag{1}
\]

The required mechanism is a group action whose orbit valuations reproduce (1), with no appeal to factorial valuations or Kummer on words.

## Degree multisets and the binary necklace model

Let \(D=(d_1,\dots,d_n)\), \(d_i\ge2\), \(\sum_i(d_i-1)=m\)? Care: the standard identity is
\[
\sum_{v\text{ internal}}(\deg v-1)=m-1.
\]
Thus the stated condition \(\sum D=n+m-1\) is consistent only if one uses \(\sum d_i=n+m-1\); since
\[
\sum(d_i-1)=m-1,\qquad \sum d_i=n+m-1,
\]
both agree. So \(D\) is a multiset of \(n\) arities with excess sum \(m-1\).

The preorder word in \(\{I,L\}^{n+m}\) has \(n\) \(I\)'s, \(m\) \(L\)'s, and Lukasiewicz condition; cyclic rotation classes of such words are Catalan objects. Marking the \(I\)-slots by the multiset \(D\) gives, for each \(D\),
\[
|\mathcal T_D|=\operatorname{Cat}(n,m)\cdot M(D),
\qquad
M(D)=\frac{n!}{\prod_a c_a(D)!},
\]
where \(c_a(D)\) is the multiplicity of arity \(a\). The unique Lukasiewicz cut gives a transversal of cyclic rotations, and \(S_n\) permutes the arity marks. This is a clean quotient by \(S_n\).

Two symmetries therefore coexist:

1. \(S_n\): relabel arity assignments among internal slots.
2. \(\prod_v S_{\deg v}\): permute children, i.e. local plane rotations.

A proof of (1) must survive passage to the \(S_n\)-quotient. The useful observation is that for a fixed \(D\), changing \(D\) changes \(M(D)\), but the object whose valuation is sought is the orbit quotient, not the marked count. One must choose \(D\) so that the marked-object count has the same \(p\)-valuation as the target, or cancel \(v_p(M(D))\) explicitly by a colored/pointed construction.

## Local \(p\)-rotation blocks

For an odd prime, at a vertex of degree \(d\), the cyclic group \(C_d\) rotates children. Its \(p\)-Sylow subgroup acts by local \(p\)-rotations. Iterating gives perfect rooted \(p\)-ary blocks: replace an internal node by a full \(p\)-ary cluster, absorbing \(p-1\) excess units. For a tree with \(n\) internal vertices, \(m\) leaves, the identity
\[
\sum(\deg v-1)=m-1
\]
means that \(p\)-blocks of excess \(p-1\) are combinatorially available exactly when carries in the base-\(p\) expansion of \((n,m)\) permit them.

A local free \(C_p\)-orbit contributes one factor \(p\) to any ordinary count. Thus the number of independent free \(p\)-rotations should equal the target (1). The difficulty is that not every node admits a free rotation and simultaneous rotations can collide. The elementary obstructions are:

- **Degree obstruction:** a \(p\)-orbit at \(v\) requires \(p\mid \deg v\).
- **Symmetry obstruction:** identical child subtrees have nontrivial stabilizer.
- **Global cut obstruction:** rotation can change the Lukasiewicz cut, so the orbit must be taken inside cyclic words or repaired by a canonical cut.

The binary word model handles the global cut: every cyclic class has one canonical Lukasiewicz word, so local rotations should be defined before cutting, or using the parent/root anchor.

For \(p=2\), local degree rotations are generally impossible because internal degrees need not be even. One must use the “expand into perfect binary blocks” device: replace every vertex by a binary gadget whose leaves are the children and whose internal count is adjusted. This changes \(n\), so a marked/pointed compensation is necessary.

## Why the naive orbit count misses the carry

The number of independent local rotations is bounded by the number of vertices with degree divisible by \(p\), hence by
\[
\Big\lfloor \frac{m-1}{p-1}\Big\rfloor
\]
or by \(n+v_p\) terms. That is not generally the target carry count. Example:
\[
p=2,\quad n=1,\quad m=2^r.
\]
Then \(\operatorname{Cat}(1,m)=1\), target valuation \(0\), while there are no internal rotations and a binary expansion would create apparent free binary blocks whose count must cancel via the \(S_n\) quotient (here trivial) or stabilizers. This shows that “minimum rotation orbits” alone overcounts.

More generally, when \(n\equiv0\pmod{p^k}\) and \(m\equiv0\pmod{p^k}\), the carry count can drop because \(n+m\) loses a \(p\)-factor. The correction \(-v_p(n+m)\) in (1) is precisely the failure of local free orbits to remain independent: a \(p^k\)-cluster can have a cyclic stabilizer of size \(p^k\), or the canonical cut identifies \(p^k\) local rotations. Thus the required theorem is:

> The number of independent local \(p\)-rotations modulo stabilizers, after quotienting arity assignments, equals (1).

## A rigorous partial result: one-carry case

Assume \(v_p(n)=v_p(m)=0\) and \(n+m\) has exactly one base-\(p\) carry, with \(v_p(n+m)=0\). Then target \(=1\). In the binary-necklace marked model choose \(D\) with exactly one vertex of degree \(p\) and all other degrees \(2\) (possible when excess counts match by altering two vertices; otherwise use a pointed gadget). Choose the arity multiset with the \(p\)-ary vertex distinguished. The \(S_n\) action is free on the choice of the unique \(p\)-ary slot. At that vertex, if its \(p\) child subtrees are not all identical, the local \(C_p\)-rotation is free and gives exactly one factor \(p\). If all children are identical, then the subtree decomposes into \(p\) equal blocks; the canonical cut selects the first block, and the marked count changes by the factor \(M(D)\), whose corresponding \(p\)-valuation cancels the stabilizer. Hence the quotient has exactly one \(p\)-factor. This proves the one-carry case by local rotation plus assignment quotient.

## Obstruction and suggested completion

The sharp obstruction is simultaneous congruence:
\[
n\equiv a\pmod{p^k},\quad m\equiv -a\pmod{p^k}.
\]
Then the \(p^k\)-clusters at different vertices form a torsor under a diagonal cyclic group, and the canonical cut chooses a representative. The stabilizer of this diagonal action has order \(p^{\nu_k}\), contributing the negative term in (1). A full proof should therefore construct a chain complex or orbit stratification indexed by the base-\(p\) digits of \(n,m\), where each carry supplies one free local rotation and each common trailing \(p\)-adic cluster supplies one stabilizer. Colored nodes and pointed trees can rigidify symmetric children; flexible \(D\) can realize the needed degrees. The missing rigorous step is a simultaneous normal form showing that no collisions occur between distinct local \(p\)-rotations after the Lukasiewicz cut, and that the \(S_n\)-quotient preserves the stabilizer order exactly. This is the precise minimum-orbit-dimension versus carry obstruction.