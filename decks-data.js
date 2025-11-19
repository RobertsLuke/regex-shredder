const DECKS_DATA = {
  "regex-languages": {
    "id": "regex-languages",
    "name": "3 - REGEX LANGUAGES",
    "cards": [
      {
        "question": "Find the language for: a + b",
        "answer": "{a, b}"
      },
      {
        "question": "Find the language for: a + bc",
        "answer": "{a, bc}"
      },
      {
        "question": "Find the language for: ab + ba",
        "answer": "{ab, ba}"
      },
      {
        "question": "Find the language for: ab*",
        "answer": "{a, ab, abb, abbb, ...}"
      },
      {
        "question": "Find the language for: a + b*",
        "answer": "{a, Λ, b, bb, bbb, ..., bⁿ, ...}"
      },
      {
        "question": "Find the language for: ab* + c",
        "answer": "{c, a, ab, ab², ..., abⁿ, ...}"
      },
      {
        "question": "Find the language for: ab* + bc*",
        "answer": "{a, b, ab, bc, abb, bcc, ..., abⁿ, bcⁿ, ...}"
      },
      {
        "question": "Find the language for: a*bc* + ac",
        "answer": "{ac, b, ab, bc, abc, aabc, ..., aⁿbcᵐ, ...}"
      },
      {
        "question": "Find all strings in L((a + b)*b(a + ab)*) of length < 4",
        "answer": "b, ab, bb, aab, abb, bbb, bab, aba, bba, baa, ba"
      },
      {
        "question": "Find regex for: {a, b, c}",
        "answer": "a + b + c"
      },
      {
        "question": "Find regex for: {aa, ab, ac}",
        "answer": "aa + ab + ac"
      },
      {
        "question": "Find regex for: {Λ, bb, bbbb, bbbbbb, ...}",
        "answer": "(bb)*"
      },
      {
        "question": "Find regex for: {a, b, ab, ba, abb, baa, ..., abⁿ, baⁿ, ...}",
        "answer": "ab* + ba*"
      },
      {
        "question": "Find regex for: {a, aaa, aaaaa, ..., a²ⁿ⁺¹, ...}",
        "answer": "a(aa)*"
      },
      {
        "question": "Find regex for: {Λ, a, abb, abbbb, ..., ab²ⁿ, ...}",
        "answer": "Λ + a(bb)*"
      },
      {
        "question": "Find regex for: {Λ, a, b, c, aa, bb, cc, ..., aⁿ, bⁿ, cⁿ, ...}",
        "answer": "a* + b* + c*"
      },
      {
        "question": "Find regex for: {Λ, a, b, ca, bc, cca, bcc, ..., cⁿa, bcⁿ, ...}",
        "answer": "Λ + c*a + bc*"
      },
      {
        "question": "Find regex for: {aⁿbᵐ, n ≥ 4, m ≤ 3}",
        "answer": "aaaaa*(Λ + b + bb + bbb)"
      },
      {
        "question": "Find regex for: {aⁿbᵐ, n ≥ 3, m is even}",
        "answer": "aaaa*(bb)*"
      },
      {
        "question": "Find regex for: {aⁿbᵐ, (n + m) is even}",
        "answer": "(aa)*(bb)* + a(aa)*b(bb)*"
      },
      {
        "question": "Find regex for: All strings with even length",
        "answer": "(aa + ab + ba + bb)* = ((a + b)(a + b))*"
      },
      {
        "question": "Find regex for: All strings whose length is a multiple of 3",
        "answer": "((a + b)(a + b)(a + b))*"
      },
      {
        "question": "Find regex for: All strings containing substring aba",
        "answer": "(a + b)*aba(a + b)*"
      },
      {
        "question": "Find regex for: All strings with odd number of a's",
        "answer": "b*ab*(ab*ab*)*"
      },
      {
        "question": "Find regex for: All strings except those with substring aa",
        "answer": "(b + ab)*(Λ + a)"
      },
      {
        "question": "Find regex for: All strings except those with substring aaa",
        "answer": "(b + ab + aab)*(Λ + a + aa)"
      }
    ]
  },
  "grammars": {
    "id": "grammars",
    "name": "2 - GRAMMARS",
    "cards": [
      {
        "question": "Find language for grammar:\nS → a | aS",
        "answer": "{a, aa, aaa, ...}"
      },
      {
        "question": "Find language for grammar:\nS → Λ | aSb",
        "answer": "{Λ, ab, aabb, aaabbb, ...}"
      },
      {
        "question": "Find language for grammar:\nS → aS | bS",
        "answer": "Empty language, no string"
      },
      {
        "question": "Find grammar for:\n{bb, bbbb, bbbbbb, ...}",
        "answer": "T = {b}, S is start symbol\nS → bb | bbS"
      },
      {
        "question": "Find grammar for:\n{a, ba, bba, bbba, ...}",
        "answer": "T = {a, b}, S is start symbol\nS → a | bS"
      },
      {
        "question": "Find grammar for:\n{Λ, ab, abab, ababab, ...}",
        "answer": "T = {a, b}, S is start symbol\nS → Λ | abS"
      },
      {
        "question": "Find grammar for:\n{bb, bab, baab, baaab, ...}",
        "answer": "T = {a, b}, N = {A, S}\nS → bAb\nA → Λ | aA"
      },
      {
        "question": "Find grammar for:\n{wwᴿ | w ∈ Σ*} where Σ = {a, b, c}",
        "answer": "T = {a, b, c}, S is start symbol\nS → Λ | aSa | bSb | cSc"
      },
      {
        "question": "Find grammar for:\nBinary numerals representing odd natural numbers (leading zeros allowed)",
        "answer": "T = {0, 1}, N = {D, S}\nS → D1 | 1\nD → 1 | D0 | D1"
      },
      {
        "question": "Find grammar for:\nDecimal numerals representing odd natural numbers (leading 0 allowed)",
        "answer": "T = {0-9}, N = {D, S}\nS → D1 | D3 | D5 | D7 | D9\nD → Λ | D0 | D1 | ... | D9"
      },
      {
        "question": "Find grammar for:\n{aⁿb | n ≥ 0}",
        "answer": "T = {a, b}, S is start symbol\nS → b | aS"
      },
      {
        "question": "Find grammar for:\n{aⁿbᵐ | n ≥ 1 and m ≥ 1}",
        "answer": "T = {a, b}, N = {A, B, S}\nS → AB\nA → a | aA\nB → b | bB"
      },
      {
        "question": "Find grammar for:\n{aⁿbcⁿ | n ≥ 0} ∪ {bⁿaᵐ | n ≥ 0, m ≥ 0}",
        "answer": "T = {a, b, c}, N = {W, A, B, C, S}\nS → W | C\nW → aWc | b\nC → BA\nB → Λ | bB\nA → Λ | aA"
      }
    ]
  },
  "dfa-nfa": {
    "id": "dfa-nfa",
    "name": "4 - DFA AND NFA",
    "cards": [
      {
        "question": "Construct a DFA for: a + b\nover the alphabet Σ = {a, b}",
        "answer": "States: 0 (start), 1 (final), and 2\n\nTransition function:\nT(0, a) = 1\nT(0, b) = 1\nAll other transitions → state 2\n\nNote: The alphabet is important to define which transitions lead to the dead state.",
        "diagram": "answer",
        "svg": "<svg width=\"500\" height=\"250\" viewBox=\"0 0 500 250\"><defs><marker id=\"arrow-dfa1\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"3\" orient=\"auto\"><polygon points=\"0 0, 10 3, 0 6\" fill=\"black\" /></marker></defs><line x1=\"30\" y1=\"125\" x2=\"80\" y2=\"125\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa1)\"/><text x=\"10\" y=\"130\" font-size=\"16\" font-style=\"italic\">Start</text><circle cx=\"110\" cy=\"125\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"133\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">0</text><line x1=\"135\" y1=\"125\" x2=\"235\" y2=\"125\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa1)\"/><text x=\"185\" y=\"115\" font-size=\"18\" font-style=\"italic\">a, b</text><circle cx=\"265\" cy=\"125\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"265\" cy=\"125\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"265\" y=\"133\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">1</text><path d=\"M 240 145 Q 185 210 130 145\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa1)\"/><text x=\"185\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" font-style=\"italic\">a, b</text><circle cx=\"410\" cy=\"125\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"410\" y=\"133\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">2</text><line x1=\"290\" y1=\"125\" x2=\"385\" y2=\"125\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa1)\"/><text x=\"337\" y=\"115\" font-size=\"18\" font-style=\"italic\">a, b</text><path d=\"M 430 105 C 460 60, 460 190, 430 145\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa1)\"/><text x=\"470\" y=\"130\" font-size=\"18\" font-style=\"italic\">a, b</text></svg>"
      },
      {
        "question": "Construct a DFA for: a + b*\nover the alphabet Σ = {a, b}",
        "answer": "States: 0, 1, 2, 3\nStart state: 0\nFinal states: 0, 1, 2\n\nTransition function:\nT(0, a) = 1\nT(0, b) = 2\nT(2, b) = 2\nAll other transitions → state 3",
        "diagram": "answer",
        "svg": "<svg width=\"600\" height=\"300\" viewBox=\"0 0 600 300\"><defs><marker id=\"arrow-dfa2\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"3\" orient=\"auto\"><polygon points=\"0 0, 10 3, 0 6\" fill=\"black\" /></marker></defs><line x1=\"30\" y1=\"150\" x2=\"80\" y2=\"150\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"10\" y=\"155\" font-size=\"16\" font-style=\"italic\">Start</text><circle cx=\"110\" cy=\"150\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"150\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">0</text><line x1=\"135\" y1=\"140\" x2=\"215\" y2=\"90\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"175\" y=\"105\" font-size=\"18\" font-style=\"italic\">a</text><circle cx=\"245\" cy=\"70\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"70\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"245\" y=\"78\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">1</text><line x1=\"135\" y1=\"160\" x2=\"215\" y2=\"210\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"175\" y=\"200\" font-size=\"18\" font-style=\"italic\">b</text><circle cx=\"245\" cy=\"230\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"245\" cy=\"230\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"245\" y=\"238\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">2</text><path d=\"M 265 210 C 310 190, 310 270, 265 250\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"325\" y=\"235\" font-size=\"18\" font-style=\"italic\">b</text><circle cx=\"450\" cy=\"150\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"450\" y=\"158\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">3</text><line x1=\"270\" y1=\"70\" x2=\"425\" y2=\"135\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"340\" y=\"90\" font-size=\"18\" font-style=\"italic\">a, b</text><line x1=\"270\" y1=\"225\" x2=\"425\" y2=\"160\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"340\" y=\"210\" font-size=\"18\" font-style=\"italic\">a</text><path d=\"M 470 130 C 510 100, 510 200, 470 170\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa2)\"/><text x=\"525\" y=\"155\" font-size=\"18\" font-style=\"italic\">a, b</text></svg>"
      },
      {
        "question": "Construct a DFA for: ab* + bc*\nover the alphabet Σ = {a, b, c}",
        "answer": "States: 0 (start), 1 (final), 2 (final), and 3\n\nTransition function:\nT(0, a) = 1\nT(1, b) = 1\nT(0, b) = 2\nT(2, c) = 2\nAll other transitions → state 3",
        "diagram": "answer",
        "svg": "<svg width=\"600\" height=\"350\" viewBox=\"0 0 600 350\"><defs><marker id=\"arrow-dfa3\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"3\" orient=\"auto\"><polygon points=\"0 0, 10 3, 0 6\" fill=\"black\" /></marker></defs><line x1=\"30\" y1=\"175\" x2=\"80\" y2=\"175\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"10\" y=\"180\" font-size=\"16\" font-style=\"italic\">Start</text><circle cx=\"110\" cy=\"175\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"183\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">0</text><line x1=\"130\" y1=\"160\" x2=\"210\" y2=\"100\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"170\" y=\"120\" font-size=\"18\" font-style=\"italic\">a</text><circle cx=\"240\" cy=\"80\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"80\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"240\" y=\"88\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">1</text><path d=\"M 255 60 C 295 30, 295 130, 255 100\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"310\" y=\"85\" font-size=\"18\" font-style=\"italic\">b</text><line x1=\"130\" y1=\"190\" x2=\"210\" y2=\"250\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"170\" y=\"235\" font-size=\"18\" font-style=\"italic\">b</text><circle cx=\"240\" cy=\"270\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"270\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"240\" y=\"278\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">2</text><path d=\"M 255 290 C 295 320, 295 220, 255 250\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"310\" y=\"275\" font-size=\"18\" font-style=\"italic\">c</text><circle cx=\"450\" cy=\"175\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"450\" y=\"183\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">3</text><line x1=\"135\" y1=\"175\" x2=\"425\" y2=\"175\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"280\" y=\"165\" font-size=\"18\" font-style=\"italic\">c</text><line x1=\"260\" y1=\"90\" x2=\"430\" y2=\"165\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"340\" y=\"120\" font-size=\"16\" font-style=\"italic\">a, c</text><line x1=\"260\" y1=\"260\" x2=\"430\" y2=\"185\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"340\" y=\"240\" font-size=\"16\" font-style=\"italic\">a, b</text><path d=\"M 470 155 C 520 130, 520 220, 470 195\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-dfa3)\"/><text x=\"535\" y=\"180\" font-size=\"16\" font-style=\"italic\">a, b, c</text></svg>"
      },
      {
        "question": "Construct an NFA for: a*bc* + ac\nover the alphabet Σ = {a, b, c}",
        "answer": "States: 0 (start), 1, 2 (final), 3, 4 (final)\n\nTransition function:\nT(0, a) = {1}\nT(1, c) = {2}\nT(0, λ) = {3}\nT(3, a) = {3}\nT(3, b) = {4}\nT(4, c) = {4}\nAll other transitions = ∅",
        "diagram": "answer",
        "svg": "<svg width=\"700\" height=\"400\" viewBox=\"0 0 700 400\"><defs><marker id=\"arrow-nfa1\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"3\" orient=\"auto\"><polygon points=\"0 0, 10 3, 0 6\" fill=\"black\" /></marker></defs><line x1=\"30\" y1=\"120\" x2=\"80\" y2=\"120\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"10\" y=\"125\" font-size=\"16\" font-style=\"italic\">Start</text><circle cx=\"110\" cy=\"120\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">0</text><line x1=\"135\" y1=\"120\" x2=\"215\" y2=\"120\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"175\" y=\"110\" font-size=\"18\" font-style=\"italic\">a</text><circle cx=\"245\" cy=\"120\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"245\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">1</text><line x1=\"270\" y1=\"120\" x2=\"350\" y2=\"120\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"310\" y=\"110\" font-size=\"18\" font-style=\"italic\">c</text><circle cx=\"380\" cy=\"120\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"380\" cy=\"120\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"380\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">2</text><line x1=\"110\" y1=\"145\" x2=\"110\" y2=\"235\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"95\" y=\"195\" font-size=\"18\">Λ</text><circle cx=\"110\" cy=\"265\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"273\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">3</text><path d=\"M 90 250 C 50 230, 50 280, 90 280\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"30\" y=\"270\" font-size=\"18\" font-style=\"italic\">a</text><line x1=\"135\" y1=\"265\" x2=\"375\" y2=\"265\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"255\" y=\"255\" font-size=\"18\" font-style=\"italic\">b</text><circle cx=\"405\" cy=\"265\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"405\" cy=\"265\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"405\" y=\"273\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">4</text><path d=\"M 425 250 C 465 230, 465 300, 425 280\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa1)\"/><text x=\"480\" y=\"270\" font-size=\"18\" font-style=\"italic\">c</text></svg>"
      },
      {
        "question": "Construct an NFA for: (a + b)*a\nover the alphabet Σ = {a, b}",
        "answer": "States: 0 (start), 1 (final)\n\nTransition function:\nT(0, a) = {0, 1}\nT(0, b) = {0}\nAll other transitions = ∅\n\nNote: This is a minimal NFA. State 0 loops on both a and b, and transitions to final state 1 only on 'a'.",
        "diagram": "answer",
        "svg": "<svg width=\"500\" height=\"250\" viewBox=\"0 0 500 250\"><defs><marker id=\"arrow-nfa2\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"3\" orient=\"auto\"><polygon points=\"0 0, 10 3, 0 6\" fill=\"black\" /></marker></defs><line x1=\"30\" y1=\"125\" x2=\"80\" y2=\"125\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa2)\"/><text x=\"10\" y=\"130\" font-size=\"16\" font-style=\"italic\">Start</text><circle cx=\"110\" cy=\"125\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"133\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">0</text><path d=\"M 90 105 C 60 60, 160 60, 130 105\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa2)\"/><text x=\"110\" y=\"50\" text-anchor=\"middle\" font-size=\"18\" font-style=\"italic\">a, b</text><line x1=\"135\" y1=\"125\" x2=\"275\" y2=\"125\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa2)\"/><text x=\"205\" y=\"115\" font-size=\"18\" font-style=\"italic\">a</text><circle cx=\"305\" cy=\"125\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"305\" cy=\"125\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"305\" y=\"133\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">1</text></svg>"
      },
      {
        "question": "Construct an NFA for: a* + ab\nover the alphabet Σ = {a, b}",
        "answer": "States: 0 (start), 1, 2 (final), 3 (final)\n\nTransition function:\nT(0, a) = {1}\nT(1, b) = {2}\nT(0, λ) = {3}\nT(3, a) = {3}\nAll other transitions = ∅\n\nNote: State 3 accepts a*, state 2 accepts ab.",
        "diagram": "answer",
        "svg": "<svg width=\"600\" height=\"350\" viewBox=\"0 0 600 350\"><defs><marker id=\"arrow-nfa3\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"3\" orient=\"auto\"><polygon points=\"0 0, 10 3, 0 6\" fill=\"black\" /></marker></defs><line x1=\"30\" y1=\"120\" x2=\"80\" y2=\"120\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa3)\"/><text x=\"10\" y=\"125\" font-size=\"16\" font-style=\"italic\">Start</text><circle cx=\"110\" cy=\"120\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">0</text><line x1=\"135\" y1=\"120\" x2=\"215\" y2=\"120\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa3)\"/><text x=\"175\" y=\"110\" font-size=\"18\" font-style=\"italic\">a</text><circle cx=\"245\" cy=\"120\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><text x=\"245\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">1</text><line x1=\"270\" y1=\"120\" x2=\"350\" y2=\"120\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa3)\"/><text x=\"310\" y=\"110\" font-size=\"18\" font-style=\"italic\">b</text><circle cx=\"380\" cy=\"120\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"380\" cy=\"120\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"380\" y=\"128\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">2</text><line x1=\"110\" y1=\"145\" x2=\"110\" y2=\"235\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa3)\"/><text x=\"95\" y=\"195\" font-size=\"18\">Λ</text><circle cx=\"110\" cy=\"265\" r=\"25\" fill=\"white\" stroke=\"black\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"265\" r=\"20\" fill=\"none\" stroke=\"black\" stroke-width=\"2\"/><text x=\"110\" y=\"273\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\">3</text><path d=\"M 90 250 C 50 230, 50 300, 90 280\" fill=\"none\" stroke=\"black\" stroke-width=\"2\" marker-end=\"url(#arrow-nfa3)\"/><text x=\"30\" y=\"270\" font-size=\"18\" font-style=\"italic\">a</text></svg>"
      },
      {
        "question": "What is a DFA (Deterministic Finite Automaton)?",
        "answer": "A DFA is a 5-tuple (Q, Σ, T, q₀, F) where:\n• Q is a finite set of states\n• Σ is the alphabet (finite set of input symbols)\n• T: Q × Σ → Q is the transition function\n• q₀ ∈ Q is the start state\n• F ⊆ Q is the set of final/accepting states\n\nKey property: For each state and input symbol, there is exactly ONE next state (deterministic)."
      },
      {
        "question": "What is an NFA (Nondeterministic Finite Automaton)?",
        "answer": "An NFA is a 5-tuple (Q, Σ, T, q₀, F) where:\n• Q is a finite set of states\n• Σ is the alphabet\n• T: Q × (Σ ∪ {λ}) → 2^Q is the transition function\n• q₀ ∈ Q is the start state\n• F ⊆ Q is the set of final states\n\nKey differences from DFA:\n• Can have multiple next states for same input\n• Can have λ (epsilon) transitions\n• T returns a SET of states (2^Q)"
      },
      {
        "question": "Is the alphabet important when defining a DFA or NFA?",
        "answer": "YES! The alphabet Σ is crucial because:\n\n1. It defines which symbols are valid inputs\n2. For DFAs: Every state must have a transition defined for EVERY symbol in Σ\n3. Symbols not in Σ are undefined/invalid\n4. Missing transitions typically go to a \"dead state\"\n5. The alphabet determines the completeness of the transition function\n\nWithout specifying Σ, you cannot determine if all necessary transitions are defined."
      },
      {
        "question": "What is a dead state (trap state) in a DFA?",
        "answer": "A dead state is a non-accepting state where:\n• Once entered, you cannot leave it\n• All transitions from it loop back to itself\n• Used to handle \"invalid\" or \"rejected\" strings\n\nExample: In DFA for 'a + b':\nState 2 is the dead state where all undefined transitions go, and it loops on all symbols.\n\nDead states ensure the DFA is complete (has transition for every state-symbol pair)."
      },
      {
        "question": "What are λ-transitions (epsilon transitions) in an NFA?",
        "answer": "λ-transitions (or ε-transitions) are:\n• Transitions that occur WITHOUT reading any input symbol\n• Allow the NFA to spontaneously move between states\n• Written as T(state, λ) or T(state, ε)\n• Make NFAs more expressive and easier to construct\n\nExample: In NFA for 'a*bc* + ac':\nT(0, λ) = {3} allows moving to state 3 without consuming input, enabling the '+' (union) in the regex."
      },
      {
        "question": "How do you convert a regular expression to an NFA? (Strategy)",
        "answer": "General strategy:\n\n1. For union (r₁ + r₂):\n   • Create start state with λ-transitions to both parts\n\n2. For concatenation (r₁r₂):\n   • Connect final states of r₁ to start state of r₂\n\n3. For Kleene star (r*):\n   • Add λ-transitions for looping back\n   • Make start state final (for empty string)\n\n4. For single symbols:\n   • Create simple transition on that symbol\n\nNFAs are easier to construct than DFAs for complex regex!"
      }
    ]
  }
};