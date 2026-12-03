# Varg 2 PRE 2023 — Question/Solution Readability & Candidate Type Patterns (Phase 2)

Date: 2026-12-03
Status: Read-only review; candidate Type names only. No question has been reassigned.

## What was checked
- Parsed the embedded `QUESTIONS` arrays from all five original PRE 2023 Maths CBT HTML papers.
- Total extracted records: 750 full CBT questions (150 per paper).
- Mathematics subject entries: 120 per paper = 600.
- All 600 Mathematics entries have a populated `sol` field containing readable solution HTML/text.
- 559 of the 600 Mathematics entries have question HTML with more than 25 characters after basic tag stripping. The remaining question prompts/options are likely image/format-backed or sparse HTML; they must not be assumed blank without inspecting rendered output.
- The separate `exams.json` PRE catalogue still has 598 records and image-based question references. This is a different representation from the original CBT HTML.

## Key finding
The original CBT HTML gives a much stronger source for Type discovery than the PRE catalogue alone: solutions are present for all 600 Mathematics entries, and many solutions explicitly state the method or formula used. This makes it possible to build candidate Types from actual question/solution patterns rather than guessing from chapter names.

However, the original HTML question code (for example `Q.99 · MATH · ...`) has not yet been reliably cross-linked to the catalogue image IDs (`m23-...`). Therefore no question-level Type assignment should be written back to `exams.json` yet.

## Candidate Type inventory from inspected PRE solutions
These are candidate patterns to test against all questions in each relevant Topic. They are not final labels and do not represent question counts.

### बहुपद (Polynomials)
1. बहुपद की घात, पदों की संख्या और गुणांक पहचानना
2. बहुपद के शून्यक ज्ञात करना
3. शून्यकों से द्विघात बहुपद बनाना
4. शून्यकों के योग और गुणनफल का संबंध
5. बहुपद का गुणनखंड करना
6. दो बहुपदों के उभयनिष्ठ गुणनखंड / HCF निकालना

Grounding examples from readable solutions include:
- Identifying the coefficient of the highest-degree term and the degree of a polynomial.
- Using a factorisation such as `(y - 8)(y + 5)` to obtain zeroes.
- Constructing a quadratic polynomial from the sum and product of zeroes.
- Finding common factors of two cubic polynomials.

### बीजीय सर्वसमिकाएँ व गुणनखंड (Algebraic Identities & Factorisation)
1. मानक सर्वसमिका से व्यंजक का मान निकालना
2. `a³ + b³ + c³` तथा `a + b + c = 0` आधारित प्रश्न
3. योग, वर्गों और गुणनफलों से `a+b+c` निकालना
4. उच्च घात वाले व्यंजक को सर्वसमिका से सरल करना
5. मध्य पद विभाजन / गुणनखंड विधि

Grounding examples include:
- Applying `a³+b³+c³=3abc` when `a+b+c=0`.
- Applying `(a+b+c)²=a²+b²+c²+2(ab+bc+ca)`.
- Using a fourth-degree identity to simplify an expression.

### द्विघात समीकरण (Quadratic Equations)
1. गुणनखंड द्वारा मूल ज्ञात करना
2. विविक्तकर से मूलों की प्रकृति / समान मूल
3. मूलों का योग और गुणनफल
4. दिए गए मूलों से द्विघात बहुपद बनाना
5. द्विघात समीकरण के रूप में अनुप्रयोग आधारित प्रश्न

Grounding examples include:
- Factoring a quadratic to obtain roots.
- Using `D=b²-4ac` for equal roots and coefficient conditions.
- Using the sum of roots `-b/a`.

### रैखिक समीकरण (Linear Equations)
1. दो चरों वाले युगपत समीकरण — विलोपन विधि
2. प्रतिस्थापन / सरल समीकरण विधि
3. कथन आधारित प्रश्न को रैखिक समीकरण में बदलना
4. अनुपात/शर्तों से रैखिक संबंध बनाना

Grounding examples include:
- Eliminating a variable by subtracting two equations with equal coefficients.
- Converting a fractional statement into a one-variable linear equation.

## Important overlap warning
Some current labels and solution methods overlap. For example, a quadratic polynomial may appear in a question currently labelled “बहुपद”, while solving it uses quadratic-equation methods. Final Topic should follow the primary syllabus concept being tested, not merely a word found in the solution. Likewise, a factorisation method may appear under polynomial, quadratic equation, or algebraic identity questions.

## Work not yet done
- No exact Type counts have been calculated.
- No question IDs have been mapped to these candidate Types.
- The 598-vs-600 catalogue discrepancy is still unresolved.
- The image-backed catalogue prompts have not been visually checked.
- These candidate Type names must be tested against all questions in each Topic and then compared with PRE 2018 before freezing the shared taxonomy.

## Next step
Continue with one Topic at a time. First map the PRE 2023 “बहुपद” set to the candidate Types only after a dependable join between catalogue IDs and original CBT question codes is established. If that join cannot be established from repository data, use a verified question-image/contact-sheet review path rather than infer IDs from ordering.

## Change status
Documentation only. No `exams.json`, syllabus, CBT HTML, website, Supabase, Cloudflare, or deployment changes.
