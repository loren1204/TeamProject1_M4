# Final Cost Model (100 / 1,000 / 10,000 users)

Planning estimates, not measured spending. Every assumption is listed so the
team can replace it with a measured or quoted value. List prices were checked
on November 30, 2026: Vercel Pro $20/month per seat (1M function invocations
included), Supabase Pro $25/month (100,000 MAUs included), and hosted
gpt-oss-120b at $0.15 input / $0.60 output per million tokens (Together, Groq
via OpenRouter; some OpenRouter providers are as low as $0.03 / $0.15).

## What one request costs

Each student message makes **two model calls**: the Planner, then the Tutor
(`web/server/agent.mjs`). Token use per request comes from the code:

| Part | Planner call | Tutor call | Source |
|---|---|---|---|
| System rules | ~330 tokens | ~380 tokens | ~1,000-character policy plus role instructions |
| Assignment context | ~150–600 tokens | same, plus the plan (~300) | context is capped at ~2,900 characters |
| Recent conversation | 0–3,000 tokens | same | last 10 messages, ≤3,000 characters each |
| Output cap | 2,048 tokens | 4,096 tokens | `NRP_PLANNER_MAX_TOKENS`, `NRP_TUTOR_MAX_TOKENS` |

**Measured (November 30, 2026):** we ran the two-agent Python agent on the
ten evaluation cases twice (20 questions) and read the token counts from its
traces. A question used **3,414 input and 1,431 output tokens on average**
(input 1,778–4,721; output 594–2,654). Output includes gpt-oss reasoning
tokens. The Python agent made 3–5 model calls per question, because using a
tool takes an extra call; Kaizen makes exactly two. These were single-turn
questions, so longer chats would add input tokens from the last 10
messages.

Two price assumptions:

| Assumption | Cost per request | Basis |
|---|---|---|
| **Conservative (used below)** | **$0.010** | The M3 planning figure, kept for continuity. It leaves room for longer chats and pricier models |
| Token-priced gpt-oss (measured tokens) | ~$0.0014 | 3,414 × $0.15/M + 1,431 × $0.60/M (Together/Groq list price). The heaviest measured question was $0.0023; the cheapest OpenRouter providers ($0.03/$0.15) bring the average to ~$0.0003 |

The current NRP access is free academic research access, so **the prototype
pays $0 for inference today**. A commercial product could not rely on it, so
every scenario below prices inference as if it were paid.

## Usage assumption

**30 requests per active student per month.** That is roughly two study
sessions a week with about four messages each. `[TEAM INPUT]` Replace this with
observed usage from a pilot if one becomes available.

## Monthly cost by user count

| | 100 users | 1,000 users | 10,000 users |
|---|---:|---:|---:|
| Requests per month | 3,000 | 30,000 | 300,000 |
| Model inference ($0.01/request) | $30 | $300 | $3,000 |
| Web hosting (Vercel Pro, $20/month) | $20 | $20 | $60 (usage above the included amount, estimated) |
| Auth and database (Supabase Pro, $25/month) | $25 | $25 | $50 (larger compute, estimated) |
| Logging, storage, monitoring | $5 | $20 | $75 |
| **Total per month** | **$80** | **$365** | **$3,185** |
| **Cost per user per month** | **$0.80** | **$0.37** | **$0.32** |
| Total if inference is ~$0.0014/request | $54 | $106 | $596 |

Fixed costs dominate at 100 users. Inference dominates from about 1,000 users
upward, so the **two-call design is the main cost lever**. Shortening the
Planner prompt or reusing the plan across turns cuts costs at scale.

**Not included:** staff time (development, support, course setup), sales,
FERPA and privacy review, and the image analysis that testers asked for, which
would raise the cost per request.

## Break-even

The revenue assumption is the M2 planning price of **$20–$40 per student per
year** (about $1.67–$3.33 a month), sold to an institution or department.
`[TEAM INPUT]` No willingness-to-pay evidence exists, so this price is unvalidated.

At the low price ($1.67 per student per month), each student contributes:

```text
contribution = price − variable cost
             = $1.67 − (30 × $0.01 + ~$0.01 logging)
             = $1.36 per student per month
```

| Fixed monthly cost covered | Students needed (= ceil(fixed / $1.36)) |
|---|---:|
| Infrastructure only (~$45) | **34 students**, about one course section |
| Infrastructure + a part-time maintainer (~$2,045, assumed $2,000/month) | **1,504 students** |
| Infrastructure + one full-time engineer (~$8,045, assumed $8,000/month) | **5,916 students** |

At the high price ($3.33), the contribution is $3.02, and break-even with a
part-time maintainer drops to 678 students.

## Viability assessment

- **The technology is cheap to run.** Even at the conservative price, serving
  a student costs less than $1 a month, and running costs are covered by about
  34 paying students.
- **People are the real cost.** A product that needs a maintainer needs about
  1,500 students at the low price. That is several departments, not one pilot
  course.
- **Revenue is the weakest assumption.** M4 produced no pricing or
  willingness-to-pay evidence, institutions buy slowly, and the instructor
  tester framed Kaizen as a Canvas supplement rather than a separate purchase.
- **The free inference doesn't carry over.** NRP research access will not
  support a commercial product, so the cost must be priced as above.
- **Honest conclusion:** the project is viable as a grant- or
  department-funded pilot. It is not yet proven as a business. The next proof
  point is one department agreeing to pilot it, with or without paying.
