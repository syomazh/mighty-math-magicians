# AI use and delegation index

The researcher posed the mathematical questions, directed the examples and revisions, supplied the other team's paper and identified the error in the triangular diagram. Codex developed arguments, searched the literature, compared the two Round 1 proofs, wrote the LaTeX and TikZ, compiled the PDF and assembled the records.

## Open Math OS

The local mmm-om harness recorded seven attempts on December 23, 2026. Each directory contains the brief and metadata, plus the response when available. Start times are UTC.

| Start | Model | Task and record | Status |
|---|---|---|---|
| 22:46:53 | deepseek/deepseek-v4.1-flash | [Child permutations](logs/delegations/20261223-224653Z_4sr_aulp/) | Complete |
| 22:46:53 | z-ai/glm-5.3-flash | [Child permutations](logs/delegations/20261223-224653Z_rubkxrsa/) | Failed, HTTP 429 |
| 22:46:53 | deepseek/deepseek-v4.1-flash | [Necklace proposal and uniqueness](logs/delegations/20261223-224653Z_vrulx147/) | Truncated at length limit |
| 22:47:48 | mistralai/mistral-5-flash | [Transversal proof review](logs/delegations/20261223-224748Z_8_jvaavc/) | Failed, empty response |
| 22:48:46 | deepseek/deepseek-v4.1-flash | [Transversal proof review](logs/delegations/20261223-224846Z_md752l6z/) | Complete |
| 23:14:34 | deepseek/deepseek-v4.1-flash | [Local rotations and valuation](logs/delegations/20261223-231434Z_a4h8jjek/) | Complete |
| 23:14:34 | deepseek/deepseek-v4.1-flash | [Interaction of the two actions](logs/delegations/20261223-231434Z_a90wwsmo/) | Complete |

These are raw exploratory responses. Completion indicates only that a response finished. For example, one review incorrectly telescoped the sum of the arities to m, overlooking the n − 1 differences between ceilings and floors. Another count inserted an extra factor of 1/(n + m) after already dividing by the necklace length. The [note](mixed-arity.pdf) gives the arguments used in the final version. No external run reviewed the complete final PDF.
