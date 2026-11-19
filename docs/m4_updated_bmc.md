# M4 Updated Business Model Canvas

## Source note

The M2 canvas is section 2.3 of the M2 report (`InstructAI1_M2`). The table
below compares it with this M4 canvas block by block. The block sections that
follow give the full M4 content, and a bold note marks each block that changed
significantly. Changes are tied to M4 evaluation and user-testing findings.
Financial figures come from
[`m3_cost_and_sustainability.md`](./m3_cost_and_sustainability.md) and are
planning estimates, not measured spending.

## M2 to M4 comparison

| Block | M2 canvas (summary) | M4 status and reason |
|---|---|---|
| Customer Segments | Three segments: STEM students (first-touch users), instructors (the actual buyer who configures and approves use), and institutions needing governed, auditable AI. | **Unchanged in substance.** M2 already named instructors and institutions. M4 added one instructor-perspective session, which is early support for the instructor role. It does not validate a paying buyer. |
| Value Propositions | Teachers: tracking each student's thought process and getting data from it. Students: test preparation and guided help matched to the teacher's expectations. Institutions: cheaper BYOM, privacy, and class data to judge the curriculum. | **Changed.** Testers valued course-organized conversations, similar examples and practice. They also asked for direct concept explanations (Tester 1), a clear reason when an answer is withheld (Tester 2) and privacy transparency (Tester 3). The analytics claim is currently backed only by demonstration data, and the 'cheaper BYOM' claim was not tested. |
| Channels | School district packages, installation inside platforms such as LON-CAPA, and a board exam guide in a state package. | **Changed.** M4 channels are the Kaizen web app, university pilots, instructor recommendation and possible Canvas or LMS integration. Tester 2 found the layout familiar from Canvas, and the instructor tester framed Kaizen as a supplement to Canvas. District packages and board-exam channels are not supported by M4 evidence and are deferred. |
| Customer Relationships | Students self-serve once an instructor configures the course. Instructors get guided setup and return for the misconception analytics dashboard. | **Changed.** Students need clear tutoring limits, data transparency and conversation continuity across devices (Testers 2 to 4). The instructor tester wanted consistent policies and analytics that reflect learning, not conversation volume. The dashboard currently uses demonstration data, so the retention loop in M2 is not yet real. |
| Revenue Streams | Per-student or per-course usage tiers, institutional licensing at $20 to $40 per student per year, add-ons, optional data-insights reporting, and grant funding. | **Unchanged.** M4 produced no willingness-to-pay or pricing evidence, so the model and the $20 to $40 planning range remain unvalidated assumptions. |
| Key Resources | Multimodal LLM access (BYOM), MCP tools, instructor persona settings, handwritten-work image processing, and instructor course materials as retrieval data. | **Changed.** The Kaizen web workspace, Supabase authentication and Vercel hosting are now real resources. Image analysis is not: Tester 5 found that uploads are not interpreted, and uploaded image contents are not sent to the tutoring model. The M2 handwritten-work resource is therefore still a goal. |
| Key Activities | Gathering configuration data, maintaining per-instructor guidelines, injection protection, guided assistance, and tuning when to stop the help loop. | **Changed.** M4 added running the ten-case evaluation, iterating the tutor prompt, and fixing evaluation measurement. The evaluation showed concept explanations (m3_001) and refusal wording (m3_004) as the main remaining behaviors to improve. |
| Key Partners | Universities, professors, academic centers, standardized testing and prep, board exams, K-12, and individual students. | **Changed (narrowed).** The scope-down keeps universities, instructors and digital-education specialists, and adds technical dependencies (NRP, Supabase, Vercel). Testing, board-exam and K-12 partners are not supported by M4 evidence. LMS integration is a future option. |
| Cost Structure | Usage-scaled model, storage and logging costs; fixed costs for development, course setup, safety and FERPA review, and maintenance. | **Changed (small).** Hosting, database and authentication are added. The two-call Planner and Tutor flow, at an estimated $0.01 per request, is a scaling risk. The estimates are planning figures, not measured spending. |

## Customer Segments

**(Unchanged in substance: the M2 canvas already named students,
instructors, and institutions. M4 added one instructor-perspective session,
which is early support for the instructor role but does not establish a paying
customer.)**

- Undergraduate STEM students are the primary end users.
- University instructors may configure and manage course policies.
- Higher education institutions may implement and pay for the platform.
- Digital education departments may support implementation and evaluation.

Instructors and institutions are potential customers and administrators, not
validated paying customers.

## Value Propositions

- Course-specific AI tutoring.
- Academic assistance without completing restricted graded assignments.
- Guided reasoning and independent learning.
- Instructor-controlled AI assistance.
- Similar examples and practice activities.
- Educational assistance outside class.

The main value proposition remains consistent with the project: help students
take a next reasoning step while respecting course policies.

## Channels

**(Changed: Tester 2 found the assignment organization familiar from Canvas,
and George evaluated Kaizen as a possible supplement to existing courses.)**

- Kaizen web application.
- University pilot programs.
- Instructor recommendations.
- Potential future Canvas and learning-management-system integrations.

The Kaizen web workspace is deployed through Vercel. No institutional pilot
or LMS integration is claimed as established.

## Customer Relationships

**(Changed: Testers 1–5 raised needs around direct explanations, clear
restrictions, privacy information, conversation continuity, and image
feedback. Four of five undergraduate criteria were met; independent task
completion was 3/5 (60%), and no numerical satisfaction ratings were
recorded.)**

- Self-service AI tutoring.
- Course-specific support.
- Guided practice and feedback.
- Instructor-controlled educational environments.
- Student learning support.
- Clear communication about data storage and tutoring limits.

Conversation history is currently browser-scoped. The needs above are
qualitative interview feedback from completed in-person sessions on November
13, 2026. Four of five undergraduate criteria were met: next-step explanation
4/5, reuse 4/5, restriction understanding 5/5, and zero students received a
restricted full answer. Independent task completion was 3/5 (60%), below its
4/5 target. No numerical satisfaction ratings were recorded; George's
instructor-perspective evaluation is supplementary and excluded from those
counts.

## Revenue Streams

The existing documented model is institutional or department licensing,
potentially based on the number of students or courses. The M3 planning
document lists a planning range of $20–$40 per student per year; it is
unvalidated and is not a confirmed price or willingness-to-pay result.
Possible options consistent with that model include per-student or
per-course pricing, usage tiers, department or institution licenses,
additional subjects, analytics exports, and education grants. No new
revenue model is assumed.

## Key Resources

**(Changed: The M4 Kaizen workspace adds web, authentication, and hosting
infrastructure to the existing agent resources.)**

- CourseGuide Planner and Tutor.
- Course policy MCP server.
- JSON-backed memory MCP server.
- NRP model infrastructure.
- React/TypeScript Kaizen web workspace.
- Supabase authentication.
- Vercel hosting.
- Course policies.
- Evaluation datasets and testing infrastructure.

## Key Activities

**(Changed: The automated result is 6/10, below the 8/10 target; completed
interviews identified related needs for clearer tutoring limits and
consistent instructor policies. Student testing met four of five criteria,
with independent completion at 3/5 (60%), below target.)**

- Maintaining and improving the tutoring agent.
- Evaluating agent responses.
- Improving academic-integrity enforcement.
- Managing course-specific policies.
- Improving independent task completion, the only M3 student criterion not
  met (3/5 against a 4/5 target), and validating the other four student
  criteria in later testing.
- Maintaining Kaizen.
- Developing meaningful educational analytics.

## Key Partners

**(Changed: George's completed evaluation recommends compatibility with
existing LMS workflows, raising a future integration-partner opportunity.)**

- NRP model infrastructure.
- Supabase authentication services.
- Vercel hosting services.
- University instructors.
- Higher education institutions.
- Digital education specialists.
- Potential future LMS integration partners.

These are dependencies or potential collaborators; no formal institutional or
LMS partnerships are claimed.

## Cost Structure

**(Changed: Kaizen adds web hosting and authentication/database needs to the
cost categories documented for the two-call agent.)**

- Model inference and API usage. Each request uses a Planner call and a Tutor
  call.
- Hosting, database, and authentication services.
- Software development and application maintenance.
- Evaluation and quality assurance.
- Course setup and policy maintenance.
- Potential future institutional integrations.

The M3 document's planning estimates are approximately $0.01 per completed
request and the following monthly scenarios. They are illustrative estimates,
not measured M4 spending or current provider quotes.

| Scenario | Requests/month | Model cost | Storage/logging | Fixed costs | Total |
|---|---:|---:|---:|---:|---:|
| Pilot course | 1,000 | $10 | $5 | $100 | $115 |
| Expected adoption | 10,000 | $100 | $20 | $150 | $270 |
| High usage | 50,000 | $500 | $75 | $300 | $875 |

The two-model-call workflow is a scaling risk. The cost document notes that
longer prompts, memory retrieval, image analysis, and analytics can also
increase costs. No separate Supabase or Vercel price is estimated here.
