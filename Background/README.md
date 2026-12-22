# Catalan numbers

[Open the 25-slide PDF](slides.pdf) · Mighty Math Magicians · Caltech Mathathon, Round 2 preparation

Slides 2–8 derive the Catalan formula from binary trees and Dyck paths. Slides 9–13 compare models. Slides 14–16 prove the Fuss–Catalan formula by counting forests. Slides 17–25 count rational paths and return to tree symmetries.

**Notation.** The slides use q for the slope parameter and k = q + 1 for the arity. Round 1 used q for the arity. A rectangle has n east steps and m south steps.

## How the talk was made

- [Journal](JOURNAL.md) records the revisions and checks in Pacific time.
- [AI use](AI_USAGE.md) indexes the original model briefs, metadata and available responses.
- [Claim ledger](CLAIMS.md) separates derivations, examples and references.
- [Source](source/) contains the slide generator, typeset equations and PDF assembly script.

The approved PDF is the reference copy. Its SHA-256 is `c3bbc653a116502cbdaae012555b08cf23a1ce0aa210fdc96ba64e793f6b1618`.

## Rebuilding

From `source/`, run `node slides.mjs` with the OpenAI `@oai/artifact-tool` package available. Export the resulting `candidate.pptx` from PowerPoint to `base.pdf` at the original page size. Run `pdflatex formulas.tex` and then `python assemble.py` with pypdf installed. The result is `rebuilt.pdf`. The original used Windows, PowerPoint, Georgia, Calibri and Cambria Math. Font substitution can move text.

The source combines the final revisions into one build. The approved PDF was assembled by restoring page 18 from the earlier classical version. The combined build has not been checked for byte identity.
