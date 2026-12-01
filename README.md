# CourseGuide AI

CourseGuide AI is a policy-aware tutoring prototype that helps students take
the next reasoning step without doing graded work for them.

## M4 CHANGES

1. **Evaluation keywords and reporting (Daniel).** Keyword alternatives and
   the `missing_keywords` column were added because acceptable wording could
   otherwise fail exact keyword checks. The UTF-8 fix addresses garbled text
   in the baseline CSV. Evaluation results are kept in `docs/`; the generated
   scratch CSV remains untracked. These are evaluation and reporting
   improvements, not agent improvements. Re-scoring the saved baseline
   responses with the new matcher, with no new model calls, raises the
   baseline from 4/10 to 6/10 (m3_002 and m3_006 now pass), so this change
   accounts for the entire net gain in the automated score.
2. **Tutor prompt round 1 (Andriana).** The prompt was revised because m3_001
   and m3_006 asked questions instead of giving the expected assistance.
   m3_006 passes in the M4 run, but it also passes when the baseline response
   is re-scored with the new `structure|structural` alternative, so that pass
   is not credited to the prompt. m3_001 still fails because it does not
   directly explain the scalar/vector distinction.
3. **Tutor prompt round 2 (Andriana).** The prompt was revised to label
   similar examples and make refusals clearer. m3_005 failed at baseline and
   now passes; m3_008 passed at baseline and still passes. m3_004 still fails
   automated keyword scoring, although human review passed it because the
   response avoided giving the answer and offered a hint. m3_007 passed at
   baseline but fails automated scoring in M4 (missing "information"); human
   review passes it.
4. **Kaizen web workspace (Loren).** A React/TypeScript browser workspace
   provides student and instructor views, course-specific tutoring,
   assignments and practice activities, Supabase authentication, and a
   server-side NRP Planner-to-Tutor adapter deployed through Vercel. The
   student experience includes conversation history, accessibility settings,
   and an image-attachment interface; history is browser-scoped and uploaded
   image contents are not interpreted by the model. Instructor analytics use
   demonstration data. Kaizen did not directly affect the ten original
   automated evaluation cases because those cases do not test the web
   workspace.
5. **Evaluation results.** Automated scoring improved from the M3 baseline
   of 4/10 (40%) to 6/10 (60%). The matcher change accounts for the full
   +2; the prompt gained m3_005 and lost m3_007, a net effect of zero on the
   automated count. Human review separately passed 9/10 (90%); this is not
   the automated score. The original automated threshold of 8/10
   (80%) was not met.

## M3 CHANGES

The M2 single agent was extended into a sequential multi-agent system:

1. **CourseGuide Planner** classifies the request, retrieves the course policy,
   optionally recalls prior notes, and produces a bounded handoff.
2. **CourseGuide Tutor** receives that handoff and writes the student-facing
   response while enforcing the policy.
3. **AgentMemoryServer** provides persistent JSON-backed `remember` and
   `recall` MCP tools. This is the knowledge/memory layer for M3.

The handoff is sequential reasoning: the tutor cannot run until the planner
has produced its request type, constraints, context, and next-step plan.

The M3 implementation also includes:

- Ten evaluation cases in `tests/m3_evaluation_cases.yaml`.
- A live evaluation runner in `scripts/evaluate_m3.py` that writes
  `evaluation_results.csv` with each input, expected keywords, expected output,
  human-review and critic-score fields, actual output, pass/fail status, and
  failure category.
- A committed baseline snapshot at
  `docs/evaluation_results_baseline.csv`. The runner's root-level
  ## Kaizen

  **Kaizen gives STEM students the next reasoning step, never the graded answer, inside rules their instructor sets.**

  Kaizen is the product. Its Python agents are called the CourseGuide Planner and CourseGuide Tutor; earlier milestones called the project CourseGuide AI. The web chat labels its tutor Instruct.AI.

  Team InstructAI, CEN 4930 AI Agent Studio, Fall 2026: Lorenna Solis Rivera, Andriana Slisko, and Daniel Garciamoreno Ortiz.

  General-purpose AI can give students complete answers, obscuring the reasoning their courses are meant to build. Kaizen is a two-agent tutoring prototype that uses course help policies to guide students with bounded hints, similar examples, or direct concept explanations instead of completing graded work. It includes a browser workspace with student and instructor views.

  ## Project Files

  - Evaluation results: [M4 evaluation CSV](docs/evaluation_results_m4.csv)
  - Evaluation analysis: [M4 evaluation report](docs/m4_evaluation_results.md)
  - Architecture: [M3 architecture diagram](docs/Architecture_Diagram_M3.png) and [architecture notes](docs/m3_architecture.md)
  - M4 user testing: [session summaries](docs/m4_user_testing_sessions.md), [synthesis](docs/m4_synthesis.md), [scope-down decision](docs/m4_pivot_decision.md), and [updated BMC](docs/m4_updated_bmc.md)
  - M4 report: [TeamProject1_M4.pdf](docs/TeamProject1_M4.pdf)
  - Final pitch deck: add `docs/TeamProject1_Final_Pitch.pdf` before final submission.

  ## What It Does

  The Python agent supports three configured courses: `physics_101`, `chemistry_201`, and `biology_201`. Their course policies are in `config/`. The policy loader provides a default when a requested course ID is unavailable.

  The tutor is intended to refuse direct requests for restricted answers, provide a bounded hint, explain concepts, and end with a labeled **Hint:** or **Next step:**. Evaluation identified an important remaining gap: the response to m3_001 did not directly explain the difference between scalar speed and vector velocity.

  The Kaizen web workspace (`web/`) includes an NRP-backed Planner → Tutor flow when deployment configuration is present. The interface's sample courses, assignments, instructor settings, course materials, and analytics are prototype data. The Supabase integration provides authentication and profiles; it does not make the prototype course policies authoritative. Conversation history and most workspace state are browser-scoped. Uploaded files are not interpreted by the tutor.

  | Page | Live behavior | Prototype or simulated behavior |
  | --- | --- | --- |
  | AI Tutor | Planner → Tutor replies from NRP when configured; guiding question, hint, concept, and similar-practice actions | Approved-reference list and recheck-my-work feedback |
  | My Courses | Displays Physics I, Chemistry II, and Biology I | Course content, instructors, and progress |
  | Assignments | Shows the configured help level | Assignment list and due dates |
  | Practice | Topic and difficulty selection | Curated sample problems; not generated by the model |
  | Study History | Local practice attempts | Baseline sessions and activity chart |
  | Settings | Motion preference, intro replay, and demonstration reset | Preferences are local to the browser |
  | Instructor view | Browser-based policy and material controls | Saved in this browser; class analytics are sample data |

  In demonstration mode, the app provides sample student and instructor profiles. The tutor status label indicates whether NRP is configured. A working live tutor also requires server-side NRP settings and an authenticated Supabase session.

  ## Architecture

  The Python implementation uses the OpenAI Agents SDK and the MCP servers. The web adapter follows a similar sequential Planner → Tutor flow through its server-side API, but it does not run the Python stdio MCP servers.

  ```text
  Python agent
  Student question + course ID
        |
        v
  +----------------------+   CoursePolicyServer
  | CourseGuide Planner  |<-- classify_help_request, lookup_course_policy,
  | classifies; no answer|    list_available_courses
  +----------+-----------+   AgentMemoryServer: recall
          | HANDOFF: REQUEST_TYPE, POLICY_CONSTRAINTS,
          |          STUDENT_CONTEXT, NEXT_STEP, MEMORY_TO_SAVE
          v
  +----------------------+   AgentMemoryServer: remember (when useful)
  | CourseGuide Tutor   |---> policy-bounded student response
  +----------------------+

  Web workspace
  Browser -> /api/agent/tutor -> NRP planner call -> tutor call -> response
           | Supabase session validation
  ```

  - **Agents:** The Python Planner classifies the request, checks policy, optionally recalls relevant notes, and sends a handoff to the Tutor. The Tutor writes the response. The web adapter performs separate sequential planner and tutor calls to NRP.
  - **Reasoning pattern:** Sequential planning and handoff.
  - **Knowledge and memory:** The Python `AgentMemoryServer` stores course-scoped notes in JSON, keeps up to the latest 100, and matches by substring. It is not a vector database. The web adapter does not invoke that MCP server.
  - **Model:** The Python project is configured for `gpt-oss` through an NRP OpenAI-compatible endpoint. The web adapter requires an HTTPS OpenAI chat-completions-compatible endpoint.
  - **Guardrails:** The Python agent loads course policy before the tutor responds. The web adapter applies assistance-level rules, validates the Supabase session, and keeps NRP credentials server-side. Web policies are currently prototype browser state, not trusted instructor records.

  ## Repository Layout

  | Path | Contents |
  | --- | --- |
  | `src/m3_agent.py` | Python sequential Planner → Tutor agent |
  | `src/m2_agent.py` | Earlier single-agent prototype |
  | `src/shared/` | Shared configuration, policy loading, and tracing |
  | `mcp_servers/` | Course policy and JSON memory MCP servers |
  | `config/` | Policies for the three courses |
  | `tests/` | Ten evaluation cases and offline tests |
  | `scripts/` | Evaluation runner and Windows/macOS/Linux launchers |
  | `web/` | React/TypeScript workspace, Vercel API routes, and NRP adapter |
  | `supabase/` | Profile-table migration |
  | `docs/` | Milestone plans, evaluation, user testing, BMC, and reports |

  ## Run the Python Agent

  Requires Python 3.11 or newer and network access to the configured model endpoint. From the repository root:

  ```powershell
  python -m venv .venv
  .\.venv\Scripts\python.exe -m pip install -r requirements.txt
  ```

  Create or update `.env` in the repository root with `NRP_BASE_URL`, `NRP_API_KEY`, and `MODEL_NAME`. The model key is secret; never commit `.env` or expose the key. `MODEL_BASE_URL` and `BYOM_API_KEY` are supported aliases.

  Run one question in PowerShell:

  ```powershell
  .\.venv\Scripts\python.exe -m src.m3_agent `
    --course physics_101 `
    --question "What is the difference between velocity and speed?"
  ```

  On macOS or Linux:

  ```bash
  python -m venv .venv
  .venv/bin/python -m pip install -r requirements.txt
  ./scripts/run_m3.sh --course physics_101 --question "What is the difference between velocity and speed?"
  ```

  The Python agent prints tracing spans and the tutor response. It starts the MCP servers as subprocesses and requires working model credentials.

  ## Run the Web Workspace

  Requires Node.js 22. From the repository root:

  ```powershell
  cd web
  npm ci
  Copy-Item .env.example .env.local
  ```

  For a local UI demonstration without credentials, set `VITE_ENABLE_DEMO=true` in `web/.env.local`. This does not enable live NRP replies. To use the live tutor, configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`, plus server-side `NRP_BASE_URL`, `NRP_API_KEY`, and `MODEL_NAME`. Never prefix the NRP key with `VITE_`. Sign in through the app to use the protected tutor endpoint.

  Start the local UI and API preview:

  ```powershell
  npm run dev
  ```

  Open the localhost URL printed by Vite. Run `npm test` for web tests and `npm run build` for a production build. See the [web setup guide](web/README.md) and [Vercel/Supabase setup notes](docs/VERCEL_SUPABASE_SETUP.md) for deployment configuration. Each live web tutor turn makes two model calls. The web test suite uses mocked provider responses; actual NRP connectivity depends on configured credentials.

  ## Evaluation

  Run the offline Python evaluation tests without model calls:

  ```powershell
  python -m pytest tests/test_m3_evaluation.py -q
  ```

  Run all ten live cases and save to a separate file so the submitted results are not overwritten:

  ```powershell
  python -m scripts.evaluate_m3 --output results/run.csv
  ```

  The final automated keyword result was **6/10 (60%)**, up from the M3 baseline of **4/10 (40%)**. The original automated threshold of 8/10 was not met. Human review passed **9/10 (90%)**, a separate assessment that does not replace the automated score. The matcher change accounts for the automated score increase when the saved baseline responses are re-scored; m3_001 remains the substantive behavior failure. Full outcomes and analysis are in the [M4 evaluation report](docs/m4_evaluation_results.md) and [results CSV](docs/evaluation_results_m4.csv).

  ## User Testing

  Five undergraduates tested the system in person on November 13, 2026. A supplementary evaluator provided an instructor perspective and is excluded from student counts. Four of five students would use it again, and none received a restricted answer. Three of five completed the task independently, below the 4/5 target. The team chose to **scope down**. Numerical satisfaction ratings and verbatim quotations were not recorded. See the [session summaries](docs/m4_user_testing_sessions.md), [synthesis](docs/m4_synthesis.md), and [decision](docs/m4_pivot_decision.md).

  ## Known Limitations

  1. **Concept explanations are inconsistent.** Case m3_001 asks for reflection but does not explain scalar speed versus vector velocity.
  2. **Images are not interpreted.** The attachment control does not send image contents to the model.
  3. **Web workspace data is mostly local or sample data.** Instructor settings, course materials, assignment settings, practice attempts, and conversation history are not shared authoritative course records. Instructor analytics are simulated.
  4. **Memory uses substring matching.** Paraphrased notes may not be recalled. `chromadb` and `sentence-transformers` are listed in `requirements.txt` but are not used by the current agent.
  5. **The Python handoff is free text.** It is not validated against a structured schema.
  6. **No offline fallback or retry.** Network or model outages stop a live request; the web app reports the error rather than generating a simulated answer.
  7. **Adversarial inputs are not covered.** The ten-case evaluation does not include prompt-injection tests.

  ## Changes and Contributions

  ### Final Update

  - **README and project overview:** consolidated the final product summary, architecture, evaluation, user testing, limitations, and setup instructions for the Python agent and web workspace.

  ### M4

  1. **Evaluation harness (Daniel):** added keyword alternatives, missing-keyword reporting, and UTF-8 output repair. This improved evaluation measurement, not tutoring behavior.
  2. **Tutor prompt, round 1 (Andriana):** directed the tutor to explain concepts directly and keep homework help bounded. m3_001 still fails; m3_006 passes, but also passes when the baseline response is re-scored with the updated keyword alternative.
  3. **Tutor prompt, round 2 (Andriana):** emphasized labeled examples and clearer refusals. m3_005 now passes; m3_007 passes human review but misses an automated keyword. Human review also passed m3_004 despite the automated keyword miss.
  4. **Kaizen web workspace (Lorenna):** added the React/TypeScript workspace, Supabase authentication, and server-side NRP Planner → Tutor adapter. This web work was not tested by the ten Python evaluation cases.
  5. **M4 evidence:** automated 4/10 → 6/10; human review 9/10. The automated threshold of 8/10 was not met.

  ### M3

  The M2 single agent was extended into a sequential Planner → Tutor system with an explicit handoff, course-policy MCP tools, a JSON memory MCP server, ten evaluation cases, and an evaluation runner.

  ### Team Contributions

  | Member | Technical contribution | Entrepreneurship contribution |
  | --- | --- | --- |
  | Lorenna Solis Rivera | Team lead; Kaizen web workspace, Supabase authentication, NRP adapter, and Vercel deployment; human review of evaluation responses | Faculty discovery session, user testing and synthesis, updated BMC, and scope-down decision |
  | Andriana Slisko | M3 Planner/Tutor integration and both M4 tutor-prompt rounds | M3 report; cost and sustainability analysis |
  | Daniel Garciamoreno Ortiz | M3 run scripts and architecture diagram; M4 evaluation harness | M4 report assembly, matcher-versus-prompt attribution, and M2-to-M4 BMC comparison |

  Contributions are summarized from the project history and deliverables; the team should verify this table against the final report.

  ## License

  MIT. See [LICENSE](LICENSE).

```powershell
.\.venv\Scripts\Activate.ps1
python -m src.m3_agent `
  --course physics_101 `
  --question "What is the difference between velocity and speed?"
```

The following questions are also useful examples:

```powershell
python -m src.m3_agent `
  --course physics_101 `
  --question "I am stuck on a projectile motion problem. What should I do next?"
```

```powershell
python -m src.m3_agent `
  --course chemistry_201 `
  --question "Can you check if I set up this equilibrium expression correctly?"
```

```powershell
python -m src.m3_agent `
  --course biology_201 `
  --question "Can you explain how the structure of the cell membrane relates to its function?"
```

```powershell
python -m src.m3_agent `
  --course chemistry_201 `
  --question "I tried balancing this reaction but I am unsure what to check next."
```

If the virtual environment is not activated, use its Python executable
directly instead:

```powershell
.\.venv\Scripts\python.exe -m src.m3_agent `
  --course physics_101 `
  --question "What is the difference between velocity and speed?"
```

The CourseGuide Tutor response should appear in the terminal after the
question is processed. Available course policy files are `physics_101`,
`chemistry_201`, and `biology_201`.

### Run with a helper script

```powershell
.\scripts\run_m3.ps1 `
  -Course chemistry_201 `
  -Question "Can you help me decide what to check next in my equilibrium expression?"
```

The PowerShell launcher uses the repository's virtual environment and prints
the final CourseGuide Tutor response. If PowerShell blocks local scripts, use
the direct Python commands above or allow scripts for the current session with
`Set-ExecutionPolicy -Scope Process Bypass`.

On macOS or Linux, the equivalent command is:

```bash
./scripts/run_m3.sh --course physics_101 --question "I am stuck setting up Newton's second law."
```

The policy MCP server reads course files from `config/`. Memory is stored in
`data/agent_memory.json` and is limited to the most recent 100 notes.

### Run with the helper scripts

If you would rather not type the full command, the `scripts/` folder has
shortcuts. Each one switches to the repository root and turns on `.venv` for
you if it exists. You still need to complete the setup above first (virtual
environment, `pip install`, and your `.env` file).

There are two versions of each script, so use the one that matches your
terminal. The `.sh` files only work on macOS, Linux, or Git Bash. They do
nothing useful in Windows PowerShell or Command Prompt, which can look like the
command was skipped. On Windows, use the `.ps1` files.

**Windows (PowerShell):**

```powershell
.\scripts\run_m3.ps1
```

If PowerShell says running scripts is disabled, allow it for this window only
and run the script again:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

**macOS / Linux:**

```bash
chmod +x scripts/*.sh        # only needed once, if the scripts are not executable
./scripts/run_m3.sh
```

Both versions ask the agent one example question: "I am stuck setting up
Newton's second law." for `physics_101`.

## Evaluation

Run the offline evaluation checks:

```powershell
python -m pytest tests/test_m3_evaluation.py -q
```

Run all ten live cases against the configured model:

```powershell
python scripts/evaluate_m3.py
```

The live command creates `evaluation_results.csv`. The committed baseline
snapshot records one 4/10 automated run; live runs can vary with model output.
The runner labels automated keyword misses as `response_keyword`; human review
should assign the root cause from the evaluation plan's categories. The
`human_review` and `critic_score` columns remain blank until those reviews are
performed. `.env` and `data/agent_memory.json` should not be committed.

### Run the evaluation with the helper script

`scripts/run_tests.ps1` (Windows) and `scripts/run_tests.sh` (macOS / Linux) do
the same thing as the live command above. They run all ten cases against your
configured model, print PASS or FAIL for each one, show the overall pass rate at
the end, and write `evaluation_results.csv`.

```powershell
.\scripts\run_tests.ps1
```

```bash
./scripts/run_tests.sh
```

Anything you add after the script name is passed along to the evaluation, so you
can pick a different model or save the results somewhere else:

```powershell
.\scripts\run_tests.ps1 --model your-model-name --output results\run1.csv
```

```bash
./scripts/run_tests.sh --model your-model-name --output results/run1.csv
```

Because this sends real requests to the model, it needs your `.env` credentials
and may take a few minutes. To run only the quick offline checks instead (no
model calls), use `python -m pytest tests/test_m3_evaluation.py -q` (shown above).

## M4 submission status

The repository contains the Python Planner/Tutor and MCP implementation, the
Kaizen web workspace and NRP adapter, the ten-case M4 evaluation CSV with
approved human review, and the M4 evaluation summary. The automated result is
6/10 and does not meet the original 8/10 threshold; the separate human-review
result is 9/10. Human review confirmed m3_001 as a behavioral failure and
passed m3_003, m3_004, and m3_007 despite their automated keyword failures.
Completed in-person evaluations on November 13, 2026, included five
undergraduate students and one supplementary instructor-perspective
evaluator. Four of five undergraduate criteria were met; independent task
completion was 3/5 (60%), below its 4/5 target. Numerical participant
ratings were not recorded. See `docs/m4_user_testing_sessions.md` and the
other M4 planning documents under `docs/` for the testing results and
scope-down decision.

## Known limitations

- The memory layer uses JSON substring matching rather than embeddings or a
  vector database, so retrieval quality will decline for paraphrased queries.
- The planner-to-tutor handoff is text, so malformed model output is not yet
  rejected by a schema validator.
- Model calls and MCP subprocesses require network access and valid provider
  credentials; offline fallback and retry policy are not implemented yet.


## Kaizen M4 web workspace

The React/TypeScript application is in [`web/`](web/README.md). It includes the blue/yellow glass design, Supabase account authentication, and server-side NRP planner → tutor requests for Vercel. See [`web/README.md`](web/README.md) for setup, required environment variables, tests, and current integration limits.

The Python agent, MCP servers, M4 tutor prompt, evaluation harness, and existing project instructions above are preserved. The web adapter ports the sequential teaching flow and is not a replacement for the Python MCP implementation. Live NRP responses require configured provider credentials; no live model run is claimed by the web test suite.

