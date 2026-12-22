The proposed solution is **correct**; here's the verification:

**Pascal-style identity check.** From $A(n,r)=\binom{kn+r}{n}-k\binom{kn+r-1}{n-1}$:
- $A(n,r-1)=\binom{kn+r-1}{n}-k\binom{kn+r-2}{n-1}$
- $A(n-1,r+k-1)=\binom{k(n-1)+r+k-1}{n-1}-k\binom{k(n-1)+r+k-2}{n-2}=\binom{kn+r-1}{n-1}-k\binom{kn+r-2}{n-2}$

Sum: $\binom{kn+r-1}{n}+\binom{kn+r-1}{n-1} - k\Big[\binom{kn+r-2}{n-1}+\binom{kn+r-2}{n-2}\Big] = \binom{kn+r}{n}-k\binom{kn+r-1}{n-1}=A(n,r)$. ✓ (Pascal used twice.)

**Induction order.** The recurrence steps down in $r$ by 1 and down in $n$ by 1 (with $r$ jumping up to $r+k-1$). So double induction on $(n,r)$ lexicographically—outer on $n$, inner on $r$—works: $A(n,r)$ depends on $A(n,r-1)$ (same $n$, smaller $r$) and $A(n-1,\cdot)$ (smaller $n$, arbitrary $r$). Base cases: $A(0,r)=1$ (formula gives $\binom{r}{0}-k\binom{r-1}{-1}=1$, treating the second term as 0) and $A(n,0)=0$ for $n\ge1$ (formula: $\binom{kn}{n}-k\binom{kn-1}{n-1}$; using $\binom{kn}{n}=\frac{kn}{n}\binom{kn-1}{n-1}=k\binom{kn-1}{n-1}$, it vanishes). ✓

**$r=1$ simplification.** $A(n,1)=\binom{kn+1}{n}-k\binom{kn}{n-1}$. Since $\binom{kn+1}{n}=\binom{kn}{n}+\binom{kn}{n-1}$ and $\binom{kn}{n}=k\binom{kn-1}{n-1}$, while $\binom{kn}{n-1}=\frac{kn}{n}\binom{kn-1}{n-2}\cdot\frac{1}{k}\cdot k$ — more directly, $\binom{kn+1}{n}-k\binom{kn}{n-1}=\frac{1}{kn+1}\binom{kn+1}{n}=\frac{1}{(k-1)n+1}\binom{kn}{n}$, the standard Fuss–Catalan number. ✓

Proof is self-contained and sound.