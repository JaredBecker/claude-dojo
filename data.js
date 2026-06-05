/* ============================================================
   ClaudeDojo — COURSE CONTENT
   ------------------------------------------------------------
   STRUCTURE:  Program  ->  Modules  ->  Sections
     - A MODULE is a course in the certification
       (e.g. "Introduction to Agent Skills").
     - A SECTION is a lesson inside that module
       (e.g. "What are skills?"). Flashcards + quiz live here.
     - The mock exam pulls quiz questions from EVERY section
       in EVERY module.

   This is the ONLY file you edit as you go. Add a new SECTION
   only when you've sent its notes — we build them one at a time.

   SECTION schema:
   {
     id: "unique-id",                 // globally unique across all modules
     title: "Section title",
     summary: "Plain-language overview.",
     keyPoints: ["Must-remember bullet."],
     flashcards: [ { front: "Prompt", back: "Answer" } ],
     quiz: [ { q: "Question?", options: ["A","B","C","D"], answer: 0, explanation: "Why." } ]
   }
   ============================================================ */

const COURSE = {
  name: "ClaudeDojo",
  passMark: 0.8,         // mock exam pass threshold (80%)
  examLength: 20,        // questions pulled into a mock exam
  examMinutes: 25,       // timer

  modules: [
    {
      id: "intro-agent-skills",
      title: "Introduction to Agent Skills",
      belt: "orange",    // module card accent color
      blurb: "What Skills are, how to build and configure them, and how to share them across your team and organization.",
      sections: [

        /* ---------- SECTION 1 — What are skills? ---------- */
        {
          id: "what-are-skills",
          title: "What are skills?",
          summary:
            "A Skill is a markdown file that teaches Claude how to do something once, which Claude then applies automatically whenever it's relevant — ending the constant repetition of your coding standards, PR-review structure, or commit-message format. More fully, agent skills are folders of instructions, scripts, and resources an agent can discover and use to work more accurately and efficiently. In Claude Code each Skill has a SKILL.md file, and its description is how Claude decides whether to use it: Claude compares your request against every available skill's description and activates the ones that match. Skills live either as personal skills in ~/.claude/skills (they follow you across all projects) or project skills in .claude/skills at the repository root (anyone who clones the repo gets them). Unlike CLAUDE.md, which loads into every conversation, and slash commands, which you must type, skills load on demand and trigger automatically when the situation matches — and only their name and description sit in context until then.",
          lead:
            "Every time you explain your team's standards to Claude — how a PR review should read, what a commit message should look like — you're repeating yourself. **Skills fix this:** write the knowledge down once, and Claude applies it automatically whenever it's relevant.",
          content: [
            {
              heading: "What a Skill is",
              body: "A Skill is a markdown file that teaches Claude how to do something once. More fully, agent skills are folders of instructions, scripts, and resources that Claude Code can discover and use to handle a task more accurately. Each Skill lives in a `SKILL.md` file with a name and description in its frontmatter.",
              code: "---\nname: pr-review\ndescription: Reviews pull requests for code quality. Use when reviewing PRs or checking code changes.\n---",
              codeNote: "Below the frontmatter you write the actual instructions — your review checklist, formatting rules, whatever Claude needs for the task."
            },
            {
              heading: "How a Skill is laid out on disk",
              body: "Each skill is its own folder inside `skills/`, and the file inside is always named `SKILL.md` — case-sensitive, uppercase `SKILL`, lowercase `.md`. Because every skill lives in a separate folder, they can all share that same `SKILL.md` filename without ever clashing. The folder name is what makes each skill unique.",
              code: ".claude/\n└── skills/\n    ├── pr-review/\n    │   └── SKILL.md\n    └── commit-style/\n        └── SKILL.md",
              codeLabel: "Folder structure",
              codeNote: "Two skills, two folders — each with its own SKILL.md. No filename conflict.",
              points: [
                "The folder name is the skill's identifier and should match the `name` in the frontmatter.",
                "`name` must be lowercase letters, numbers, and hyphens — no spaces, no capitals.",
                "Same layout in both spots: `~/.claude/skills/<name>/SKILL.md` (personal) and `.claude/skills/<name>/SKILL.md` (project)."
              ]
            },
            {
              heading: "How Claude picks the right Skill",
              body: "The **description** is how Claude decides whether to use a Skill. When you ask it to review a PR, Claude compares your request against every available Skill's description and activates the ones that match — no slash command, no reminder needed."
            },
            {
              heading: "Where Skills live",
              body: "Where you save a Skill decides who gets it.",
              points: [
                "**Personal** — `~/.claude/skills` (on Windows, `C:/Users/<you>/.claude/skills`). Follows you across every project: your commit style, documentation format, how you like code explained.",
                "**Project** — `.claude/skills` at the repository root, committed to version control. Anyone who clones the repo gets it automatically: team standards, brand guidelines, fonts, colors."
              ]
            },
            {
              heading: "Skills vs. CLAUDE.md vs. slash commands",
              body: "All three customise Claude, but Skills are the automatic, task-specific one.",
              points: [
                "**CLAUDE.md** loads into every conversation — use it for always-on rules like 'always use TypeScript strict mode'.",
                "**Skills** load on demand when they match, so only their name + description take up context until then.",
                "**Slash commands** must be typed; Skills trigger themselves when Claude recognises the situation."
              ]
            },
            {
              heading: "When to reach for a Skill",
              body: "Skills shine for specialised knowledge tied to a specific task:",
              points: [
                "Code-review standards your team follows",
                "Commit-message formats you prefer",
                "Brand guidelines for your organization",
                "Documentation templates for specific docs",
                "Debugging checklists for a particular framework"
              ]
            },
            {
              callout: true,
              icon: "🥋",
              title: "Rule of thumb",
              text: "If you find yourself explaining the same thing to Claude repeatedly, that's a skill waiting to be written."
            }
          ],
          keyPoints: [
            "A Skill is a markdown file that teaches Claude something once; Claude then applies it automatically whenever it's relevant.",
            "Agent skills are folders of instructions, scripts, and resources an agent can discover and use to work more accurately and efficiently.",
            "The description in SKILL.md is how Claude decides whether to use a skill — it matches your request against all skill descriptions and activates the ones that fit.",
            "A SKILL.md frontmatter has two fields — name and description (e.g. name: pr-review) — and the actual instructions go in the body below it.",
            "Personal skills live in ~/.claude/skills and follow you across every project (your personal preferences). On Windows that's C:/Users/<your-user>/.claude/skills.",
            "Project skills live in .claude/skills at the repo root, committed to version control; anyone who clones the repository gets them automatically (team standards).",
            "CLAUDE.md loads into every conversation; skills load on demand, and only their name + description stay in context until triggered.",
            "Slash commands must be typed; skills trigger automatically when Claude recognises the situation.",
            "Good skill candidates: code-review standards, commit-message formats, brand guidelines — anything you explain to Claude repeatedly."
          ],
          flashcards: [
            { front: "What, in one sentence, is a Skill?", back: "A markdown file that teaches Claude how to do something once, which Claude then applies automatically whenever it's relevant." },
            { front: "More fully, what are agent skills?", back: "Folders of instructions, scripts, and resources that an agent can discover and use to do things more accurately and efficiently." },
            { front: "In Claude Code, how does Claude decide whether to use a skill?", back: "It compares your request against the description of every available skill and activates the ones that match." },
            { front: "What two fields go in a SKILL.md frontmatter, and where do the instructions go?", back: "name and description (e.g. name: pr-review / description: 'Reviews pull requests for code quality. Use when reviewing PRs…'). The instructions go in the body below the frontmatter." },
            { front: "How is each skill organised on disk?", back: "Each skill gets its own folder inside skills/, named after the skill, with a file named exactly SKILL.md inside it — e.g. .claude/skills/pr-review/SKILL.md." },
            { front: "If every skill's file is called SKILL.md, don't the filenames clash?", back: "No — each skill lives in its own separate folder, so the identical SKILL.md filename never conflicts. The folder name is what makes each skill unique." },
            { front: "Does the SKILL.md filename's capitalisation matter?", back: "Yes — it's case-sensitive: uppercase SKILL, lowercase .md. skill.md or Skill.md won't be discovered." },
            { front: "Where do personal skills live, and what's special about them?", back: "In ~/.claude/skills (your home directory); they follow you across all of your projects. On Windows: C:/Users/<your-user>/.claude/skills." },
            { front: "Where do project skills live, and who gets them?", back: "In .claude/skills at the repository root; anyone who clones the repo gets them automatically." },
            { front: "Personal skill vs project skill — what goes in each?", back: "Personal: your own preferences (commit style, documentation format, how you like code explained). Project: team standards (brand guidelines, fonts, colors)." },
            { front: "How do skills differ from CLAUDE.md in how they load?", back: "CLAUDE.md loads into every conversation; a skill loads on demand only when it matches, and only its name + description sit in context until then." },
            { front: "How do skills differ from slash commands?", back: "Slash commands must be typed; skills trigger automatically when Claude recognises the situation." },
            { front: "Rule of thumb for when to write a skill?", back: "If you find yourself explaining the same thing to Claude repeatedly, that's a skill waiting to be written." }
          ],
          quiz: [
            {
              q: "What is a Skill, most simply?",
              options: [
                "A shell command that runs automatically on an event",
                "A markdown file that teaches Claude something once, applied automatically when relevant",
                "A separate context window for a subtask",
                "A setting that loads into every conversation"
              ],
              answer: 1,
              explanation: "A skill is a markdown file teaching Claude how to do something once, which it then applies automatically whenever relevant."
            },
            {
              q: "How does Claude decide whether to use a particular skill?",
              options: [
                "It runs every skill in order",
                "It matches your request against each skill's description and activates the matches",
                "It always uses the most recently created skill",
                "You must type a slash command to invoke it"
              ],
              answer: 1,
              explanation: "The description is how Claude decides: it compares your request to every skill's description and activates the ones that match."
            },
            {
              q: "Where do PERSONAL skills live?",
              options: ["~/.claude/skills", ".claude/skills in the repo root", "CLAUDE.md", "/etc/claude/skills"],
              answer: 0,
              explanation: "Personal skills go in ~/.claude/skills (your home directory) and follow you across all projects. On Windows that's C:/Users/<your-user>/.claude/skills."
            },
            {
              q: "What goes in a SKILL.md file's frontmatter?",
              options: [
                "The full task instructions only",
                "A name and a description",
                "allowed-tools and hooks",
                "The list of teammates who can use it"
              ],
              answer: 1,
              explanation: "Frontmatter holds the name and description; the actual instructions go in the body below it."
            },
            {
              q: "You create two skills, pr-review and commit-style. How can both use a file named SKILL.md without conflicting?",
              options: [
                "You can't — each skill's file needs a unique name",
                "Each skill lives in its own folder, so the identical filename never clashes",
                "The second one must be renamed SKILL2.md",
                "Only one skill is allowed per repository"
              ],
              answer: 1,
              explanation: "Each skill is its own folder inside skills/ (e.g. pr-review/SKILL.md and commit-style/SKILL.md). The folder name makes each skill unique, so the SKILL.md filename can repeat safely."
            },
            {
              q: "A teammate clones your repository. Which skills do they automatically get?",
              options: [
                "Your personal skills from ~/.claude/skills",
                "The project skills committed in .claude/skills at the repo root",
                "All skills on your machine",
                "None — skills can't be shared"
              ],
              answer: 1,
              explanation: "Project skills live in .claude/skills inside the repo, so anyone who clones it gets them automatically. Personal skills stay with you."
            },
            {
              q: "You want Claude to ALWAYS use TypeScript strict mode in every conversation. Where does that belong?",
              options: ["A skill's description", "CLAUDE.md", "A slash command", "allowed-tools"],
              answer: 1,
              explanation: "Always-on rules belong in CLAUDE.md, which loads into every conversation. Skills load only on demand when they match a request."
            },
            {
              q: "How do skills differ from slash commands?",
              options: [
                "Skills must be typed; slash commands are automatic",
                "Slash commands must be typed; skills trigger automatically when the situation matches",
                "They are identical",
                "Skills cannot take any input"
              ],
              answer: 1,
              explanation: "Slash commands require you to type them; skills apply automatically when Claude recognises a matching situation."
            },
            {
              q: "Why does Claude load only a skill's name and description until it's needed?",
              options: [
                "To hide the skill from teammates",
                "To keep the context window from filling up",
                "Because the skill body is encrypted",
                "To make the skill run on the GPU"
              ],
              answer: 1,
              explanation: "Only name + description stay in context so the window isn't filled; the full body loads on demand (e.g. a PR checklist loads when you ask for a review, not while debugging)."
            }
          ]
        },

        /* ---------- SECTION 2 — Creating your first skill ---------- */
        {
          id: "first-skill",
          title: "Creating your first skill",
          summary:
            "Build a personal pr-description skill end to end — folder, SKILL.md, restart — then see how Claude Code discovers and matches skills at startup, the confirmation step before loading, and the Enterprise → Personal → Project → Plugins priority order when names conflict.",
          lead:
            "Time to build one for real. You'll create a personal **pr-description** skill — a folder, a `SKILL.md`, and a restart — then look under the hood at how Claude Code discovers and matches skills, and which one wins when names collide.",
          content: [
            {
              heading: "Create the skill folder",
              body: "Because it's a personal skill it lives in your home directory and works across every project. Make a folder inside `skills/` — the folder name should match the skill name.",
              code: "mkdir -p ~/.claude/skills/pr-description",
              codeLabel: "Terminal"
            },
            {
              heading: "Write the SKILL.md",
              body: "Inside that folder, create a `SKILL.md`. It has two parts: the **frontmatter** (between the `---` dashes) holding the name and description, and the **instructions** below it.",
              code: "---\nname: pr-description\ndescription: Writes pull request descriptions. Use when creating a PR, writing a PR, or when the user asks to summarize changes for a pull request.\n---\n\nWhen writing a PR description:\n\n1. Run `git diff main...HEAD` to see all changes on this branch\n2. Write a description following this format:\n\n## What\nOne sentence explaining what this PR does.\n\n## Why\nBrief context on why this change is needed\n\n## Changes\n- Bullet points of specific changes made\n- Group related changes together\n- Mention any files deleted or renamed",
              codeLabel: "SKILL.md",
              points: [
                "**name** identifies the skill.",
                "**description** is the matching criteria — it tells Claude *when* to use the skill.",
                "Everything after the second `---` is the **instructions** Claude follows once the skill is activated."
              ]
            },
            {
              heading: "Test it",
              body: "Claude Code loads skills at startup, so restart your session after creating one, then check the available-skills list to confirm it's there.",
              points: [
                "Make some changes on a branch and say something like 'write a PR description for my changes.'",
                "Claude flags that it's using the pr-description skill, checks your diff, and writes the description in your template — the same format every time."
              ]
            },
            {
              heading: "How skill matching works",
              body: "Here's what happens behind the scenes whenever you send a request.",
              points: [
                "At startup, Claude Code scans **four locations** for skills but loads only each one's **name and description** — never the full body.",
                "When you send a request, Claude **semantically matches** it against those descriptions — e.g. 'explain what this function does' matches a skill described as 'explain code with visual diagrams' because the intent overlaps.",
                "On a match, Claude **asks you to confirm** before loading the skill, keeping you aware of what's entering context.",
                "After you confirm, it reads the **full SKILL.md** and follows the instructions."
              ]
            },
            {
              heading: "Priority when names conflict",
              body: "Clone a repo whose skill shares a name with one of yours — which wins? There's a clear order, highest to lowest:",
              points: [
                "**1. Enterprise** — managed settings (highest priority).",
                "**2. Personal** — your home directory (`~/.claude/skills`).",
                "**3. Project** — the repo's `.claude/skills`.",
                "**4. Plugins** — installed plugins (lowest priority)."
              ],
              codeNote: "So an enterprise 'code-review' beats your personal 'code-review'. To avoid clashes, prefer descriptive names like frontend-review or backend-review over a bare 'review'."
            },
            {
              heading: "Updating and removing skills",
              body: "Maintenance is just file operations:",
              points: [
                "**Update** — edit the skill's `SKILL.md`.",
                "**Remove** — delete the skill's directory.",
                "Either way, **restart Claude Code** for the change to take effect."
              ]
            },
            {
              callout: true,
              icon: "🔁",
              title: "Always restart",
              text: "Claude Code only discovers skills at startup. After you create, edit, or delete one, restart your session — otherwise the change won't take effect."
            }
          ],
          keyPoints: [
            "A skill is a directory containing a SKILL.md — metadata (name, description) in the frontmatter, instructions below it.",
            "At startup Claude loads only skill names and descriptions, then semantically matches incoming requests against those descriptions.",
            "You get a confirmation prompt before Claude loads the full skill content into context.",
            "Priority for name conflicts (highest → lowest): Enterprise → Personal → Project → Plugins.",
            "To update a skill edit its SKILL.md; to remove one delete its directory — and always restart Claude Code for changes to take effect."
          ],
          flashcards: [
            { front: "Command to create the folder for a personal pr-description skill?", back: "mkdir -p ~/.claude/skills/pr-description — the folder name matches the skill name." },
            { front: "What are the two parts of a SKILL.md?", back: "Frontmatter (name + description between the --- dashes) and the instructions below it." },
            { front: "In a skill, what is the description's job?", back: "It's the matching criteria — it tells Claude when to use the skill." },
            { front: "At startup, what does Claude Code load from each skill?", back: "Only the name and description — not the full content." },
            { front: "How does Claude decide a skill matches your request?", back: "Semantic matching — it compares your message against each skill's description and matches on overlapping intent." },
            { front: "What happens right before Claude loads a skill's full content?", back: "It asks you to confirm, so you stay aware of what context is being pulled in." },
            { front: "Skill priority order for name conflicts (highest → lowest)?", back: "Enterprise → Personal → Project → Plugins." },
            { front: "Enterprise 'code-review' vs your personal 'code-review' — which wins?", back: "Enterprise — it's the highest priority. Use descriptive names (e.g. frontend-review) to avoid clashes." },
            { front: "How do you update a skill, and how do you remove one?", back: "Update: edit its SKILL.md. Remove: delete its directory. Restart Claude Code either way." },
            { front: "Why must you restart Claude Code after creating or editing a skill?", back: "Skills are loaded at startup, so changes only take effect after a restart." }
          ],
          quiz: [
            {
              q: "Which command creates the folder for a personal pr-description skill?",
              options: [
                "mkdir -p ~/.claude/skills/pr-description",
                "mkdir -p ./.claude/skills/pr-description",
                "touch ~/.claude/SKILL.md",
                "claude skill new pr-description"
              ],
              answer: 0,
              explanation: "A personal skill lives in your home directory: ~/.claude/skills/<name>/. The folder name matches the skill name."
            },
            {
              q: "At startup, what does Claude Code load from each skill?",
              options: ["The entire SKILL.md", "Only the name and description", "Just the instructions body", "Nothing until you type a slash command"],
              answer: 1,
              explanation: "Claude loads only the name and description at startup, then loads the full body on demand once a skill matches and you confirm."
            },
            {
              q: "How does Claude decide which skill matches your request?",
              options: [
                "It runs every skill in alphabetical order",
                "It semantically matches your request against each skill's description",
                "It always uses your most recent personal skill",
                "You must invoke it with a slash command"
              ],
              answer: 1,
              explanation: "Claude compares your message against the descriptions using semantic matching — overlapping intent is enough, the words needn't match exactly."
            },
            {
              q: "What happens just before Claude loads a skill's full content?",
              options: ["It loads silently", "It asks you to confirm", "It restarts the session", "It deletes the other skills"],
              answer: 1,
              explanation: "A confirmation prompt keeps you aware of what context Claude is pulling in before it reads the full SKILL.md."
            },
            {
              q: "What is the skill priority order, highest to lowest?",
              options: [
                "Enterprise → Personal → Project → Plugins",
                "Personal → Enterprise → Project → Plugins",
                "Project → Personal → Plugins → Enterprise",
                "Plugins → Project → Personal → Enterprise"
              ],
              answer: 0,
              explanation: "Enterprise (managed settings) wins, then Personal, then Project, then Plugins. This lets orgs enforce standards while individuals still customise."
            },
            {
              q: "Your company has an enterprise 'code-review' skill and you make a personal one with the same name. Which is used?",
              options: ["Your personal one", "The enterprise one", "Whichever was created last", "Both are merged together"],
              answer: 1,
              explanation: "Enterprise is the highest priority, so it takes precedence over a same-named personal skill."
            },
            {
              q: "After creating or editing a skill, what must you do for it to take effect?",
              options: ["Nothing — it's instant", "Restart Claude Code", "Run a rebuild command", "Re-clone the repository"],
              answer: 1,
              explanation: "Skills are discovered at startup, so you must restart Claude Code after any create/edit/delete."
            },
            {
              q: "How do you remove a skill?",
              options: ["Edit its SKILL.md", "Delete its directory", "Comment out its frontmatter", "Rename the SKILL.md file"],
              answer: 1,
              explanation: "Deleting the skill's directory removes it. (Editing SKILL.md is how you update one.) Restart Claude Code afterward."
            },
            {
              q: "What's the best way to avoid skill name conflicts?",
              options: [
                "Use short generic names like 'review'",
                "Use descriptive names like 'frontend-review' or 'backend-review'",
                "Number every skill",
                "Put all skills in plugins"
              ],
              answer: 1,
              explanation: "Descriptive, specific names keep skills from colliding across the enterprise/personal/project/plugin locations."
            }
          ]
        },

        /* ---------- SECTION 3 — Configuration and multi-file skills ---------- */
        {
          id: "skill-configuration",
          title: "Configuration and multi-file skills",
          summary:
            "Go beyond the basics: the full set of SKILL.md metadata fields (name and description required; allowed-tools and model optional), how to write descriptions that trigger reliably by answering 'what does it do?' and 'when should Claude use it?', restricting tool access with allowed-tools for read-only or security-sensitive workflows, and structuring larger skills with progressive disclosure — keeping SKILL.md under 500 lines and linking to scripts/, references/, and assets/ that Claude reads only when needed. Scripts are special: Claude runs them without loading their contents into context, so only their output consumes tokens.",
          lead:
            "A basic skill needs only a **name** and **description**. But a handful of advanced techniques — extra metadata fields, sharper descriptions, tool restrictions, and multi-file structure — make skills far more powerful and far more efficient with your context window.",
          content: [
            {
              heading: "The four metadata fields",
              body: "The Agent Skills open standard supports several frontmatter fields. **Two are required**, the rest are optional but powerful.",
              code: "---\nname: codebase-onboarding\ndescription: Helps new developers understand how the system works. Use when someone is onboarding, exploring an unfamiliar codebase, or asking how the architecture fits together.\nallowed-tools: Read, Grep, Glob, Bash\nmodel: sonnet\n---",
              codeLabel: "SKILL.md frontmatter",
              points: [
                "**name** *(required)* — identifies the skill. Lowercase letters, numbers, and hyphens only; max **64 characters**; should match the directory name.",
                "**description** *(required)* — tells Claude *when* to use the skill. Max **1,024 characters**. The most important field, because it's what Claude matches against.",
                "**allowed-tools** *(optional)* — restricts which tools Claude may use while the skill is active.",
                "**model** *(optional)* — specifies which Claude model to use for the skill."
              ]
            },
            {
              heading: "Writing descriptions that trigger reliably",
              body: "Be explicit. If someone told you 'your job is to help with docs,' you wouldn't know what to do — Claude is the same. A good description answers **two questions**: *What does the skill do?* and *When should Claude use it?*",
              points: [
                "Lead with what the skill does, then spell out the situations that should trigger it.",
                "If a skill isn't firing when you expect, add more **keywords that match how you actually phrase requests** — the description is the matching surface, so the language matters.",
                "Vague: 'Helps with documentation.' Better: 'Generates API reference docs from code. Use when writing docs, documenting an endpoint, or updating the API reference.'"
              ]
            },
            {
              heading: "Restricting tools with allowed-tools",
              body: "Sometimes you want a skill that can **only read**, never modify — handy for security-sensitive or read-only workflows where you want guardrails. Setting `allowed-tools` limits Claude to exactly those tools while the skill is active.",
              code: "---\nname: codebase-onboarding\ndescription: Helps new developers understand how the system works.\nallowed-tools: Read, Grep, Glob, Bash\nmodel: sonnet\n---",
              codeNote: "With these tools listed, Claude can read, search, and run commands — but it can't edit or write while this skill is active. Omit allowed-tools entirely and the skill imposes no restriction; Claude falls back to its normal permission model."
            },
            {
              heading: "Progressive disclosure",
              body: "When a skill activates, its **whole SKILL.md loads into context** — it shares the window with your conversation. Cramming references, examples, and scripts into one 2,000-line file wastes context and is miserable to maintain. Progressive disclosure fixes this: keep essential instructions in SKILL.md and put detailed material in separate files Claude reads **only when needed**.",
              code: "my-skill/\n├── SKILL.md          # essential instructions + table of contents\n├── scripts/          # executable code\n├── references/       # additional documentation\n└── assets/           # images, templates, other data files",
              codeLabel: "Skill directory layout",
              points: [
                "**scripts/** — executable code.",
                "**references/** — additional documentation.",
                "**assets/** — images, templates, or other data files.",
                "In SKILL.md, link to supporting files with clear instructions on *when* to load each one — e.g. 'read architecture-guide.md when asked about system design.' It's a table of contents in context rather than the whole document."
              ]
            },
            {
              heading: "Using scripts efficiently",
              body: "Scripts are a special case of progressive disclosure: a script in your skill directory can **run without loading its contents into context** — it executes and only its *output* consumes tokens. The key is to tell Claude to **run the script, not read it**.",
              points: [
                "Great for **environment validation**, **data transformations that must stay consistent**, and **operations more reliable as tested code than as generated code**.",
                "Instruction to include: 'Run `scripts/validate.py` and use its output' — not 'read the script.'"
              ]
            },
            {
              callout: true,
              icon: "📏",
              title: "The 500-line rule",
              text: "Keep SKILL.md under 500 lines. If you're going past that, it's a signal to split detail into reference files and link to them — load the table of contents, not the whole book."
            }
          ],
          keyPoints: [
            "SKILL.md frontmatter has two required fields — name and description — plus two optional ones: allowed-tools and model.",
            "name: lowercase letters, numbers, and hyphens only; max 64 characters; should match the skill's directory name.",
            "description: max 1,024 characters; it's the most important field because Claude matches requests against it. A good one answers 'what does the skill do?' and 'when should Claude use it?'.",
            "If a skill isn't triggering, add keywords to the description that match how you actually phrase your requests.",
            "allowed-tools restricts which tools Claude can use while the skill is active (e.g. Read, Grep, Glob, Bash for a read-only skill); omitting it leaves the normal permission model in place.",
            "model specifies which Claude model the skill uses.",
            "Progressive disclosure: keep essential instructions in SKILL.md and move detail into separate files Claude reads only when needed.",
            "Conventional subdirectories: scripts/ (executable code), references/ (extra docs), assets/ (images, templates, data).",
            "Keep SKILL.md under 500 lines; past that, split content into reference files.",
            "Scripts run without loading their contents into context — only the output consumes tokens — so tell Claude to run the script, not read it."
          ],
          flashcards: [
            { front: "Which SKILL.md frontmatter fields are required, and which are optional?", back: "Required: name and description. Optional: allowed-tools and model." },
            { front: "What are the rules for the name field?", back: "Lowercase letters, numbers, and hyphens only; maximum 64 characters; should match the skill's directory name." },
            { front: "What's the maximum length of the description, and why does it matter so much?", back: "Max 1,024 characters. It's the most important field because Claude matches your request against it to decide whether to use the skill." },
            { front: "Two questions a good description should answer?", back: "What does the skill do? And when should Claude use it?" },
            { front: "Your skill isn't triggering when you expect it to. What's the fix?", back: "Add more keywords to the description that match how you actually phrase your requests — the description is the matching surface." },
            { front: "What does allowed-tools do?", back: "It restricts which tools Claude can use while the skill is active — useful for read-only or security-sensitive workflows." },
            { front: "What tools would you list for a read-only skill?", back: "Read, Grep, Glob, Bash — Claude can read, search, and run commands but cannot edit or write." },
            { front: "What happens if you omit allowed-tools entirely?", back: "The skill imposes no restriction; Claude falls back to its normal permission model." },
            { front: "What does the model field do?", back: "It specifies which Claude model the skill uses." },
            { front: "What is progressive disclosure?", back: "Keeping essential instructions in SKILL.md and putting detailed references, examples, and scripts in separate files that Claude reads only when needed — so they don't fill the context window." },
            { front: "What are the three conventional skill subdirectories and what goes in each?", back: "scripts/ (executable code), references/ (additional documentation), assets/ (images, templates, or other data files)." },
            { front: "What's the rule-of-thumb size limit for SKILL.md?", back: "Keep it under 500 lines; if you exceed that, split content into separate reference files." },
            { front: "Why are scripts especially context-efficient?", back: "A script runs without loading its contents into context — only its output consumes tokens. So you tell Claude to run the script, not read it." },
            { front: "When is a script more appropriate than generated instructions?", back: "For environment validation, data transformations that must stay consistent, and operations that are more reliable as tested code than as generated code." }
          ],
          quiz: [
            {
              q: "Which two SKILL.md frontmatter fields are required?",
              options: [
                "name and allowed-tools",
                "name and description",
                "description and model",
                "name and model"
              ],
              answer: 1,
              explanation: "name and description are required. allowed-tools and model are optional."
            },
            {
              q: "What is the maximum length of the description field?",
              options: ["64 characters", "256 characters", "1,024 characters", "There is no limit"],
              answer: 2,
              explanation: "The description can be up to 1,024 characters. (The name field is the one capped at 64 characters.)"
            },
            {
              q: "Which characters are allowed in a skill's name?",
              options: [
                "Any characters including spaces",
                "Lowercase letters, numbers, and hyphens only",
                "Uppercase and lowercase letters only",
                "Letters and underscores only"
              ],
              answer: 1,
              explanation: "name must use lowercase letters, numbers, and hyphens only, max 64 characters, and should match the directory name."
            },
            {
              q: "A good skill description should answer which two questions?",
              options: [
                "Who wrote it and when was it updated?",
                "What does the skill do, and when should Claude use it?",
                "Which model and which tools does it need?",
                "How long is it and where does it live?"
              ],
              answer: 1,
              explanation: "An effective description answers what the skill does and when Claude should use it — that's what makes it match reliably."
            },
            {
              q: "Your skill isn't triggering when you expect it to. What's the recommended fix?",
              options: [
                "Move it to the enterprise location",
                "Add keywords to the description that match how you phrase your requests",
                "Shorten the SKILL.md body",
                "Add an allowed-tools field"
              ],
              answer: 1,
              explanation: "The description is the matching surface. Adding keywords that reflect how you actually phrase requests makes the skill trigger more reliably."
            },
            {
              q: "What does the allowed-tools field do?",
              options: [
                "Lists which teammates can run the skill",
                "Restricts which tools Claude can use while the skill is active",
                "Specifies which model to use",
                "Sets the maximum number of files the skill can read"
              ],
              answer: 1,
              explanation: "allowed-tools restricts Claude to the listed tools while the skill is active — useful for read-only or security-sensitive workflows."
            },
            {
              q: "You want a skill that can read and search but never edit or write files. Which allowed-tools list fits?",
              options: [
                "Read, Edit, Write, Bash",
                "Read, Grep, Glob, Bash",
                "Edit, Write, Glob",
                "Leave allowed-tools empty"
              ],
              answer: 1,
              explanation: "Read, Grep, Glob, Bash let Claude read, search, and run commands without editing or writing. Leaving allowed-tools empty would impose no restriction at all."
            },
            {
              q: "If you omit the allowed-tools field entirely, what happens?",
              options: [
                "The skill won't load",
                "Claude can use no tools at all",
                "The skill imposes no restriction and Claude uses its normal permission model",
                "Claude can only use Read"
              ],
              answer: 2,
              explanation: "Omitting allowed-tools means no restriction is applied; Claude falls back to its normal permission model."
            },
            {
              q: "What problem does progressive disclosure solve?",
              options: [
                "Skills triggering too often",
                "A single huge SKILL.md wasting context and being hard to maintain",
                "Skills loading at the wrong priority",
                "Tools being used without permission"
              ],
              answer: 1,
              explanation: "Progressive disclosure keeps essential instructions in SKILL.md and moves detail into separate files read only when needed — saving context and easing maintenance."
            },
            {
              q: "Which subdirectory is conventionally used for executable code in a skill?",
              options: ["assets/", "references/", "scripts/", "bin/"],
              answer: 2,
              explanation: "scripts/ holds executable code; references/ holds extra documentation; assets/ holds images, templates, and other data files."
            },
            {
              q: "What's the rule-of-thumb maximum size for a SKILL.md file?",
              options: ["100 lines", "500 lines", "1,024 lines", "2,000 lines"],
              answer: 1,
              explanation: "Keep SKILL.md under 500 lines; beyond that, split content into separate reference files."
            },
            {
              q: "Why are scripts especially efficient with the context window?",
              options: [
                "They are compressed before loading",
                "They run without loading their contents into context — only their output consumes tokens",
                "They are stored on the GPU",
                "They never produce any output"
              ],
              answer: 1,
              explanation: "A script executes without its contents entering context; only its output consumes tokens. So instruct Claude to run the script, not read it."
            }
          ]
        },

        /* ---------- SECTION 4 — Skills vs. other Claude Code features ---------- */
        {
          id: "skills-vs-features",
          title: "Skills vs. other Claude Code features",
          summary:
            "Claude Code offers five customization options — Skills, CLAUDE.md, subagents, hooks, and MCP servers — and choosing the wrong one adds needless complexity. CLAUDE.md loads into every conversation (always-on standards); Skills load on demand (task-specific expertise). Subagents run in an isolated context for delegated work; Skills add knowledge to your current conversation. Hooks are event-driven (they fire on file saves or tool calls); Skills are request-driven (they activate based on what you ask). MCP servers provide external tools and integrations — a different category entirely. Each handles its own specialty, so combine them rather than forcing everything into one.",
          lead:
            "Skills aren't the only way to customise Claude Code — there's also **CLAUDE.md**, **subagents**, **hooks**, and **MCP servers**. They solve different problems, and knowing when to reach for each one stops you building the wrong thing.",
          content: [
            {
              heading: "The five options at a glance",
              body: "Each feature has its own specialty. The trick is matching the problem to the right tool instead of forcing everything into a skill.",
              points: [
                "**CLAUDE.md** — always-on project standards, loaded into every conversation.",
                "**Skills** — task-specific expertise that loads on demand when relevant.",
                "**Subagents** — isolated execution contexts for delegated work.",
                "**Hooks** — automated operations triggered by events.",
                "**MCP servers** — external tools and integrations."
              ]
            },
            {
              heading: "CLAUDE.md vs. Skills",
              body: "Both teach Claude how you work, but they differ in *when* they load. **CLAUDE.md** loads into every conversation, always — use it for project-wide rules. **Skills** load only when a request matches — your PR-review checklist doesn't need to sit in context while you're writing new code.",
              points: [
                "**Use CLAUDE.md for:** project-wide standards that always apply, constraints like 'never modify the database schema', framework preferences and coding style.",
                "**Use Skills for:** task-specific expertise, knowledge that's only relevant sometimes, detailed procedures that would clutter every conversation."
              ],
              codeNote: "Rule of thumb: 'always use TypeScript strict mode' → CLAUDE.md. 'How to structure a PR review' → a skill."
            },
            {
              heading: "Skills vs. Subagents",
              body: "A **skill** adds knowledge to your *current* conversation — its instructions join the existing context. A **subagent** runs in a *separate* context: it receives a task, works on it independently, and returns the result, isolated from the main conversation.",
              points: [
                "**Use subagents when:** you want to delegate a task to a separate execution context, you need different tool access than the main conversation, or you want isolation between delegated work and your main context.",
                "**Use skills when:** you want to enhance Claude's knowledge for the current task, and the expertise applies throughout the conversation."
              ]
            },
            {
              heading: "Skills vs. Hooks",
              body: "**Hooks** are *event-driven* — they fire on events like a file save or before a particular tool call (e.g. run a linter every time Claude saves a file). **Skills** are *request-driven* — they activate based on what you're asking.",
              points: [
                "**Use hooks for:** operations that should run on every file save, validation before specific tool calls, automated side effects of Claude's actions.",
                "**Use skills for:** knowledge that informs how Claude handles requests, guidelines that affect Claude's reasoning."
              ]
            },
            {
              heading: "MCP servers",
              body: "**MCP servers** provide external tools and integrations — connecting Claude to outside systems and data. That's a different category entirely from skills: MCP is about *capabilities and connections*, skills are about *knowledge and procedures*."
            },
            {
              heading: "Putting it all together",
              body: "A typical setup uses several at once, each handling its own specialty:",
              points: [
                "**CLAUDE.md** — always-on project standards.",
                "**Skills** — task-specific expertise that loads on demand.",
                "**Hooks** — automated operations triggered by events.",
                "**Subagents** — isolated execution contexts for delegated work.",
                "**MCP servers** — external tools and integrations."
              ]
            },
            {
              callout: true,
              icon: "🧭",
              title: "Don't force everything into skills",
              text: "Each feature handles its own specialty — and you can use several at a time. Reach for the one that fits the problem, then combine them for comprehensive customisation."
            }
          ],
          keyPoints: [
            "Claude Code has five customisation options: Skills, CLAUDE.md, subagents, hooks, and MCP servers — each solves a different problem.",
            "CLAUDE.md loads into every conversation (always-on standards); Skills load on demand (task-specific expertise).",
            "Use CLAUDE.md for project-wide standards, constraints, and coding style; use Skills for task-specific expertise that's only sometimes relevant.",
            "Subagents run in a separate, isolated execution context for delegated work and can have different tool access; Skills add knowledge to your current conversation.",
            "Hooks are event-driven — they fire on events like file saves or before tool calls; Skills are request-driven — they activate based on what you ask.",
            "MCP servers provide external tools and integrations — a different category from skills (capabilities/connections vs. knowledge/procedures).",
            "Each feature handles its own specialty; combine them rather than forcing everything into one approach."
          ],
          flashcards: [
            { front: "What are the five Claude Code customisation options?", back: "Skills, CLAUDE.md, subagents, hooks, and MCP servers." },
            { front: "CLAUDE.md vs. Skills — the core difference in loading?", back: "CLAUDE.md loads into every conversation (always-on); Skills load on demand only when a request matches." },
            { front: "What belongs in CLAUDE.md rather than a skill?", back: "Project-wide standards that always apply — constraints (e.g. 'never modify the database schema'), framework preferences, and coding style." },
            { front: "What belongs in a skill rather than CLAUDE.md?", back: "Task-specific expertise that's only relevant sometimes, and detailed procedures that would clutter every conversation." },
            { front: "Skills vs. subagents — where does each run?", back: "A skill adds knowledge to your current conversation's context; a subagent runs in a separate, isolated context, does the task independently, and returns the result." },
            { front: "When should you use a subagent?", back: "To delegate a task to a separate execution context, when you need different tool access, or when you want isolation from the main context." },
            { front: "Skills vs. hooks — what triggers each?", back: "Hooks are event-driven (fire on file saves, before tool calls); skills are request-driven (activate based on what you ask)." },
            { front: "Give an example of something that should be a hook, not a skill.", back: "Running a linter on every file save, or validating input before a specific tool call — automated side effects of Claude's actions." },
            { front: "What do MCP servers provide, and how do they differ from skills?", back: "External tools and integrations (capabilities/connections to outside systems) — a different category from skills, which provide knowledge/procedures." },
            { front: "Overall guideline for choosing among the five features?", back: "Each handles its own specialty — pick the one that fits the problem rather than forcing everything into skills, and combine several when needed." }
          ],
          quiz: [
            {
              q: "Which feature loads into EVERY conversation?",
              options: ["Skills", "CLAUDE.md", "Subagents", "Hooks"],
              answer: 1,
              explanation: "CLAUDE.md always loads into every conversation — it's for always-on standards. Skills load only on demand when relevant."
            },
            {
              q: "You want Claude to always use TypeScript strict mode across the whole project. Where does that go?",
              options: ["A skill", "CLAUDE.md", "A hook", "An MCP server"],
              answer: 1,
              explanation: "Always-on, project-wide rules belong in CLAUDE.md, which loads into every conversation."
            },
            {
              q: "What's the defining difference between a skill and a subagent?",
              options: [
                "Skills are faster; subagents are slower",
                "A skill adds knowledge to your current conversation; a subagent runs in a separate, isolated context",
                "Subagents load on demand; skills always load",
                "They are the same thing with different names"
              ],
              answer: 1,
              explanation: "Skills join your current conversation's context; subagents receive a task, work independently in an isolated context, and return results."
            },
            {
              q: "You need to delegate work to an isolated context with different tool access. Which fits best?",
              options: ["A skill", "CLAUDE.md", "A subagent", "A hook"],
              answer: 2,
              explanation: "Subagents are for delegated work in a separate execution context, optionally with different tool access and isolation from the main conversation."
            },
            {
              q: "Hooks are best described as…",
              options: [
                "Request-driven — they activate based on what you ask",
                "Event-driven — they fire on events like file saves or tool calls",
                "Always loaded into every conversation",
                "External tools and integrations"
              ],
              answer: 1,
              explanation: "Hooks are event-driven: they fire on events such as a file save or before a specific tool call. Skills, by contrast, are request-driven."
            },
            {
              q: "You want a linter to run automatically every time Claude saves a file. Which feature?",
              options: ["A skill", "A hook", "CLAUDE.md", "A subagent"],
              answer: 1,
              explanation: "Running a linter on every file save is an automated, event-triggered side effect — that's a hook."
            },
            {
              q: "How are skills triggered, compared with hooks?",
              options: [
                "Skills are event-driven; hooks are request-driven",
                "Skills are request-driven (they activate based on what you ask); hooks are event-driven",
                "Both are event-driven",
                "Both must be typed as slash commands"
              ],
              answer: 1,
              explanation: "Skills are request-driven — they activate based on your request; hooks are event-driven, firing on events."
            },
            {
              q: "What do MCP servers provide?",
              options: [
                "Always-on coding standards",
                "External tools and integrations",
                "Task-specific knowledge in the current conversation",
                "Isolated execution contexts"
              ],
              answer: 1,
              explanation: "MCP servers provide external tools and integrations — connecting Claude to outside systems. It's a different category from skills."
            },
            {
              q: "What's the overall guidance for these five features?",
              options: [
                "Put everything into skills for simplicity",
                "Each handles its own specialty — pick the right one and combine them",
                "Only ever use CLAUDE.md",
                "Never use more than one at a time"
              ],
              answer: 1,
              explanation: "Each feature has its own specialty; don't force everything into skills — choose what fits and combine multiple features for comprehensive customisation."
            }
          ]
        },

        /* ---------- SECTION 5 — Sharing skills ---------- */
        {
          id: "sharing-skills",
          title: "Sharing skills",
          summary:
            "Skills get far more valuable when shared. There are three distribution methods: commit project skills to .claude/skills so anyone who clones the repo gets them via Git; package skills into a plugin and publish it to a marketplace for broader community use; or deploy them organization-wide through enterprise managed settings, which take the highest priority and override same-named personal, project, and plugin skills — ideal for mandatory standards and compliance. An important gotcha: subagents don't inherit skills automatically. Built-in agents (Explorer, Plan, Verify) can't use skills at all; only custom subagents defined in .claude/agents can, and only when you explicitly list them in the agent's skills frontmatter field — loaded when the subagent starts.",
          lead:
            "A skill only you use is handy; the same skill shared across your team standardises how everyone works. There are **three ways to distribute skills** — repo commits, plugins, and enterprise managed settings — plus one gotcha: **subagents don't inherit your skills automatically**.",
          content: [
            {
              heading: "1. Commit skills to your repository",
              body: "The simplest method: put skills in **`.claude/skills`** and commit them. Anyone who clones the repo gets them automatically — no extra install. Push updates and everyone gets them on their next pull.",
              code: ".claude/\n├── agents/\n├── hooks/\n├── skills/\n│   └── pr-review/\n│       └── SKILL.md\n└── settings.json",
              codeLabel: "Version-controlled .claude/",
              codeNote: "The .claude directory holds your agents, hooks, skills, and settings — all version-controlled and shared through normal Git workflows.",
              points: [
                "Best for **team coding standards**, **project-specific workflows**, and skills that **reference your codebase structure**."
              ]
            },
            {
              heading: "2. Distribute skills through plugins",
              body: "Plugins extend Claude Code with custom functionality designed to be shared across teams and projects. In your plugin project, create a **`skills/` directory** that mirrors the `.claude` layout — each skill its own folder with a `SKILL.md`. Publish the plugin to a **marketplace**, and others can discover and install it.",
              points: [
                "Best when your skills **aren't too project-specific** and could be useful to community members **beyond your immediate team**."
              ]
            },
            {
              heading: "3. Enterprise deployment via managed settings",
              body: "Administrators can deploy skills **organization-wide** through managed settings. **Enterprise skills take the highest priority** — they override personal, project, and plugin skills with the same name. Managed settings also support controls like `strictKnownMarketplaces` to restrict where plugins may be installed from.",
              code: "\"strictKnownMarketplaces\": [\n  { \"source\": \"github\", \"repo\": \"acme-corp/approved-plugins\" },\n  { \"source\": \"npm\", \"package\": \"@acme-corp/compliance-plugins\" }\n]",
              codeLabel: "managed settings",
              codeNote: "The keyword is 'must': use this for standards, security requirements, and compliance workflows that MUST be consistent across the org.",
              points: [
                "Right choice for **mandatory standards**, **security requirements**, **compliance workflows**, and practices that must be identical everywhere."
              ]
            },
            {
              heading: "The gotcha: subagents don't inherit skills",
              body: "When you delegate to a subagent, it starts with a **fresh, clean context** — it does **not** automatically see your skills. There are key distinctions:",
              points: [
                "**Built-in agents** (Explorer, Plan, Verify) **can't access skills at all**.",
                "**Custom subagents** you define **can** use skills — but only when you **explicitly list** them.",
                "Skills are **loaded when the subagent starts**, not on demand like in the main conversation."
              ]
            },
            {
              heading: "Giving a custom subagent skills",
              body: "Create an agent markdown file in **`.claude/agents`** (the `/agents` command can scaffold one interactively). Its frontmatter includes a **`skills` field** listing which skills to load. Make sure those skills exist in `.claude/skills` first.",
              code: "---\nname: frontend-security-accessibility-reviewer\ndescription: \"Use this agent to review frontend code for accessibility...\"\ntools: Bash, Glob, Grep, Read, WebFetch, WebSearch, Skill\nmodel: sonnet\nskills: accessibility-audit, performance-check\n---",
              codeLabel: ".claude/agents/…md",
              codeNote: "Delegate to this subagent and it has both skills loaded, applying them to every review.",
              points: [
                "Great for **isolated task delegation with specific expertise**, **different subagents needing different skills** (frontend vs. backend reviewer), and **enforcing standards in delegated work without relying on prompts**."
              ]
            },
            {
              callout: true,
              icon: "🤝",
              title: "Match the method to the reach",
              text: "Repo commit = your team via Git. Plugin = the wider community via a marketplace. Enterprise managed settings = the whole org, highest priority, for things that *must* be consistent."
            }
          ],
          keyPoints: [
            "Skills become far more valuable shared — a team-wide PR-review skill standardises code review across the org.",
            "Method 1 — Repository: commit project skills to .claude/skills; anyone who clones the repo gets them via Git, and pushes propagate on the next pull. Best for team standards and codebase-specific workflows.",
            "The .claude directory holds agents, hooks, skills, and settings — all version-controlled and shared through Git.",
            "Method 2 — Plugins: package skills (a skills/ folder, each with a SKILL.md) into a plugin and publish to a marketplace so others can install them. Best when skills aren't too project-specific.",
            "Method 3 — Enterprise managed settings: admins deploy skills org-wide; enterprise skills take the HIGHEST priority and override same-named personal, project, and plugin skills. Best for mandatory standards, security, and compliance ('must').",
            "strictKnownMarketplaces in managed settings restricts where plugins can be installed from.",
            "Gotcha: subagents don't inherit skills automatically — they start with a fresh, clean context.",
            "Built-in agents (Explorer, Plan, Verify) can't access skills at all; only custom subagents in .claude/agents can.",
            "A custom subagent uses skills only when you explicitly list them in its frontmatter skills field; skills are loaded when the subagent starts, not on demand.",
            "Custom-subagent-with-skills shines for isolated delegation with specific expertise, different agents needing different skills, and enforcing standards without relying on prompts."
          ],
          flashcards: [
            { front: "What are the three ways to distribute skills?", back: "Repository commits (.claude/skills via Git), plugins (published to a marketplace), and enterprise managed settings (org-wide)." },
            { front: "How does committing skills to a repo share them?", back: "Put them in .claude/skills and commit; anyone who clones the repo gets them automatically, and pushes reach everyone on their next pull." },
            { front: "What does the .claude directory contain, and how is it shared?", back: "Agents, hooks, skills, and settings — all version-controlled and shared through normal Git workflows." },
            { front: "When is committing to the repo the best sharing method?", back: "For team coding standards, project-specific workflows, and skills that reference your codebase structure." },
            { front: "How do plugins distribute skills?", back: "You build a plugin with a skills/ directory (each skill a folder + SKILL.md) and publish it to a marketplace; others discover and install it." },
            { front: "When are plugins the best choice for sharing skills?", back: "When the skills aren't too project-specific and could be useful to community members beyond your immediate team." },
            { front: "How are enterprise (managed-settings) skills prioritised?", back: "Highest priority — they override personal, project, and plugin skills with the same name." },
            { front: "When should you use enterprise managed settings to deploy skills?", back: "For mandatory standards, security requirements, compliance workflows, and practices that MUST be consistent across the organization." },
            { front: "What does strictKnownMarketplaces do?", back: "In managed settings, it restricts which marketplaces (e.g. specific GitHub repos or npm packages) plugins can be installed from." },
            { front: "Do subagents inherit your skills automatically?", back: "No — a subagent starts with a fresh, clean context and does not automatically see your skills." },
            { front: "Can built-in agents (Explorer, Plan, Verify) use skills?", back: "No — built-in agents can't access skills at all. Only custom subagents can." },
            { front: "How do you give a custom subagent skills?", back: "Add an agent markdown file in .claude/agents (e.g. via /agents) and list the skills in its frontmatter `skills` field; the skills must already exist in .claude/skills." },
            { front: "When are a subagent's skills loaded?", back: "When the subagent starts — not on demand like in the main conversation." },
            { front: "When does a custom subagent with specific skills work best?", back: "For isolated task delegation with specific expertise, different subagents needing different skills (e.g. frontend vs. backend reviewer), and enforcing standards in delegated work without relying on prompts." }
          ],
          quiz: [
            {
              q: "What's the simplest way to share skills with your team?",
              options: [
                "Email the SKILL.md files",
                "Commit them to .claude/skills in the repository",
                "Publish them to npm",
                "Paste them into CLAUDE.md"
              ],
              answer: 1,
              explanation: "Commit skills to .claude/skills; anyone who clones the repo gets them automatically, and pushes propagate on the next pull."
            },
            {
              q: "Which sharing method is best for skills useful to the broader community, beyond your team?",
              options: ["Repository commit", "Plugins published to a marketplace", "Enterprise managed settings", "Personal ~/.claude/skills"],
              answer: 1,
              explanation: "Plugins are designed to be shared across teams and projects; publish to a marketplace so others can discover and install them."
            },
            {
              q: "How do enterprise (managed-settings) skills rank against same-named skills elsewhere?",
              options: [
                "They have the lowest priority",
                "They take the highest priority and override personal, project, and plugin skills",
                "They are ignored if a project skill exists",
                "They only apply to the admin's machine"
              ],
              answer: 1,
              explanation: "Enterprise skills are highest priority and override same-named personal, project, and plugin skills — ideal for mandatory standards."
            },
            {
              q: "When are enterprise managed settings the right deployment choice?",
              options: [
                "For quick personal experiments",
                "For standards, security, and compliance that MUST be consistent across the org",
                "For one-off project scripts",
                "Whenever you don't want version control"
              ],
              answer: 1,
              explanation: "The keyword is 'must' — managed settings suit mandatory standards, security requirements, and compliance workflows that must be consistent org-wide."
            },
            {
              q: "What does strictKnownMarketplaces control?",
              options: [
                "Which models a skill can use",
                "Where plugins are allowed to be installed from",
                "How many skills can load at once",
                "The order skills are matched in"
              ],
              answer: 1,
              explanation: "strictKnownMarketplaces in managed settings restricts plugin installation to approved sources (e.g. specific GitHub repos or npm packages)."
            },
            {
              q: "When you delegate a task to a subagent, what happens to your skills?",
              options: [
                "They're automatically available",
                "The subagent starts with a fresh context and does NOT see them automatically",
                "Only the most recent skill carries over",
                "They become read-only"
              ],
              answer: 1,
              explanation: "Subagents start with a clean context and don't inherit your skills. Custom subagents must explicitly list the skills they need."
            },
            {
              q: "Can the built-in Explorer, Plan, and Verify agents use skills?",
              options: [
                "Yes, all agents can use skills",
                "No — built-in agents can't access skills at all",
                "Only Plan can",
                "Only if you restart Claude Code"
              ],
              answer: 1,
              explanation: "Built-in agents can't access skills. Only custom subagents you define in .claude/agents can use them."
            },
            {
              q: "How do you make a custom subagent use specific skills?",
              options: [
                "It happens automatically once the skills exist",
                "List them in the agent's frontmatter `skills` field (in .claude/agents)",
                "Add them to CLAUDE.md",
                "Pass them as a slash command each time"
              ],
              answer: 1,
              explanation: "Add an agent markdown file in .claude/agents and list the skills in its `skills` frontmatter field; the skills must already exist in .claude/skills."
            },
            {
              q: "When are a custom subagent's skills loaded?",
              options: [
                "On demand when relevant, like the main conversation",
                "When the subagent starts",
                "Only after you confirm a prompt",
                "Never — they're just referenced"
              ],
              answer: 1,
              explanation: "A subagent's skills are loaded when it starts — not on demand the way skills activate in the main conversation."
            }
          ]
        },

        /* ---------- SECTION 6 — Troubleshooting skills ---------- */
        {
          id: "troubleshooting-skills",
          title: "Troubleshooting skills",
          summary:
            "When skills misbehave, the problem almost always falls into a few predictable buckets: the skill doesn't trigger, doesn't load, conflicts with another, or fails at runtime. Start with the skills validator (install via uv) to catch structural problems first. Doesn't trigger → it's the description; add trigger phrases that match how you actually phrase requests, since Claude matches semantically. Doesn't load → SKILL.md must sit inside a named directory (not the skills root) and be named exactly SKILL.md; run claude --debug to see loading errors. Wrong skill used → descriptions are too similar, so make them distinct. Being shadowed → a higher-priority (e.g. enterprise) skill shares the name; rename yours or talk to your admin. Plugin skills missing → clear cache, restart, reinstall. Runtime errors → check dependencies, run chmod +x on scripts, and use forward slashes in paths everywhere (even on Windows).",
          lead:
            "When a skill doesn't behave, the cause usually falls into a few predictable categories — **doesn't trigger, doesn't load, conflicts, or fails at runtime**. Here's a systematic way to diagnose each, plus the **skills validator** and **`claude --debug`**.",
          content: [
            {
              heading: "Start with the skills validator",
              body: "Before debugging anything else, run the **agent skills validator**. Installation varies by OS, but **`uv`** is the quickest way to set it up. Run it from inside your skill directory or from anywhere — it catches **structural problems** before you waste time elsewhere.",
              points: [
                "It's the fastest first check and the tool that 'earns its keep' when a plugin's structure is wrong."
              ]
            },
            {
              heading: "Skill doesn't trigger",
              body: "It exists and passes validation, but Claude won't use it. The cause is **almost always the description**. Claude uses **semantic matching**, so your request must overlap with the description's meaning — too little overlap, no match.",
              points: [
                "Check your description against how you're **actually phrasing** requests.",
                "Add **trigger phrases** users would really say.",
                "Test variations like 'help me profile this', 'why is this slow?', 'make this faster'.",
                "If any variation fails to trigger, **add those keywords** to the description."
              ]
            },
            {
              heading: "Skill doesn't load",
              body: "If it doesn't appear when you ask Claude 'what skills are available,' check the **structural requirements**, then look at the debug log.",
              code: "claude --debug",
              codeLabel: "Terminal",
              codeNote: "Look for messages mentioning your skill name — that alone often points straight to the problem.",
              points: [
                "`SKILL.md` must be inside a **named directory**, not at the skills root.",
                "The filename must be **exactly `SKILL.md`** — uppercase `SKILL`, lowercase `md`.",
                "Run `claude --debug` to surface loading errors (path, filename, YAML syntax)."
              ]
            },
            {
              heading: "Wrong skill gets used",
              body: "If Claude picks the wrong skill or seems confused between two, your **descriptions are too similar**. Make them **distinct**. Being as specific as possible doesn't just help Claude decide *when* to use a skill — it also **prevents conflicts** with other similar-sounding skills."
            },
            {
              heading: "Priority conflicts (being shadowed)",
              body: "If your **personal** skill is ignored, a **higher-priority** skill probably shares its name. For example, an enterprise `code-review` beats your personal `code-review` every time (Enterprise → Personal → Project → Plugins).",
              points: [
                "**Rename** your skill to something more distinct — usually the easier path.",
                "Or **talk to your admin** about the enterprise skill."
              ]
            },
            {
              heading: "Plugin skills not appearing",
              body: "Installed a plugin but can't see its skills? **Clear the cache, restart Claude Code, and reinstall.** If they still don't show up, the **plugin structure** is probably wrong — exactly where the **validator** pays off."
            },
            {
              heading: "Runtime errors",
              body: "The skill loads but fails during execution. A few common causes:",
              code: "chmod +x scripts/validate.sh",
              codeLabel: "Terminal",
              codeNote: "Scripts need execute permission before Claude can run them.",
              points: [
                "**Missing dependencies** — external packages must be installed; add dependency info to the skill description so Claude knows what's needed.",
                "**Permission issues** — run `chmod +x` on any scripts the skill references.",
                "**Path separators** — use **forward slashes everywhere**, even on Windows."
              ]
            },
            {
              callout: true,
              icon: "🩺",
              title: "Quick troubleshooting checklist",
              text: "Not triggering? Improve the description / add trigger phrases. Not loading? Check path, filename, and YAML. Wrong skill? Make descriptions more distinct. Being shadowed? Check the priority hierarchy and rename. Plugin skills missing? Clear cache and reinstall. Runtime failure? Check dependencies, permissions, and paths."
            }
          ],
          keyPoints: [
            "Skill problems fall into a few categories: doesn't trigger, doesn't load, conflicts/shadowed, or fails at runtime.",
            "Start with the agent skills validator (install via uv); it catches structural problems before you debug anything else.",
            "Doesn't trigger → it's the description. Claude matches semantically, so add trigger phrases that match how you actually phrase requests, and test variations.",
            "Doesn't load → SKILL.md must be inside a named directory (not the skills root) and named exactly SKILL.md (uppercase SKILL, lowercase md).",
            "Run claude --debug to see loading errors — look for messages mentioning your skill name (path, filename, YAML syntax).",
            "Wrong skill used → descriptions are too similar; make them distinct and specific, which also prevents conflicts.",
            "Being shadowed → a higher-priority skill shares the name (Enterprise → Personal → Project → Plugins). Rename yours, or talk to your admin.",
            "Plugin skills missing → clear the cache, restart Claude Code, and reinstall; if still missing, the plugin structure is wrong (use the validator).",
            "Runtime errors → install missing dependencies (and note them in the description), run chmod +x on scripts, and use forward slashes in paths everywhere, even on Windows."
          ],
          flashcards: [
            { front: "What's the first thing to try when a skill misbehaves?", back: "Run the agent skills validator (install via uv). It catches structural problems before you waste time on other debugging." },
            { front: "What are the main categories of skill problems?", back: "It doesn't trigger, doesn't load, conflicts with another skill (shadowing), or fails at runtime." },
            { front: "A skill exists and validates but won't trigger — likely cause?", back: "The description. Claude matches semantically, so the description needs trigger phrases that overlap with how you actually phrase requests." },
            { front: "How do you fix a skill that won't trigger?", back: "Test request variations; if any fail to trigger, add those keywords/phrases to the description so it overlaps with real requests." },
            { front: "Two structural requirements for a skill to LOAD?", back: "SKILL.md must be inside a named directory (not at the skills root), and the filename must be exactly SKILL.md (uppercase SKILL, lowercase md)." },
            { front: "What command surfaces skill loading errors?", back: "claude --debug — look for messages mentioning your skill name." },
            { front: "Claude keeps using the WRONG skill. Why, and the fix?", back: "The descriptions are too similar. Make them distinct and specific — this also prevents conflicts." },
            { front: "Your personal skill is being ignored. What's likely happening?", back: "A higher-priority skill (e.g. enterprise) shares the same name and wins (Enterprise → Personal → Project → Plugins)." },
            { front: "Two options when a higher-priority skill shadows yours?", back: "Rename your skill to something more distinct (usually easier), or talk to your admin about the enterprise skill." },
            { front: "Installed a plugin but its skills don't appear — first fix?", back: "Clear the cache, restart Claude Code, and reinstall. If still missing, the plugin structure is likely wrong (run the validator)." },
            { front: "Three common causes of skill runtime errors?", back: "Missing dependencies, scripts lacking execute permission, and wrong path separators." },
            { front: "How do you fix a script that won't execute in a skill?", back: "Run chmod +x on the script — scripts need execute permission." },
            { front: "What path-separator rule avoids cross-platform skill failures?", back: "Use forward slashes everywhere, even on Windows." },
            { front: "Where should you note a skill's external dependencies?", back: "In the skill description, so Claude knows what's needed (and you remember to install them)." }
          ],
          quiz: [
            {
              q: "What should you do FIRST when troubleshooting a skill?",
              options: [
                "Rewrite the whole SKILL.md",
                "Run the agent skills validator to catch structural problems",
                "Delete and recreate the skill",
                "Switch models"
              ],
              answer: 1,
              explanation: "Start with the validator (install via uv) — it catches structural issues before you spend time debugging elsewhere."
            },
            {
              q: "A skill validates but never triggers. What's the most likely fix?",
              options: [
                "Add more tools to allowed-tools",
                "Improve the description with trigger phrases that match how you phrase requests",
                "Move it to the enterprise location",
                "Rename the SKILL.md file"
              ],
              answer: 1,
              explanation: "Triggering is semantic matching against the description. Add trigger phrases/keywords that overlap with your real requests."
            },
            {
              q: "Your skill doesn't show up in 'what skills are available.' Which is a required structural rule?",
              options: [
                "SKILL.md can sit at the skills root",
                "SKILL.md must be inside a named directory and named exactly SKILL.md",
                "The file can be skill.md or Skill.md",
                "It must be written in JSON"
              ],
              answer: 1,
              explanation: "The file must live in a named directory (not the skills root) and be named exactly SKILL.md — uppercase SKILL, lowercase md."
            },
            {
              q: "Which command helps you see skill loading errors?",
              options: ["claude --verbose", "claude --debug", "claude --skills", "claude --validate"],
              answer: 1,
              explanation: "Run claude --debug and look for messages mentioning your skill name; it often points straight to the problem."
            },
            {
              q: "Claude keeps choosing the wrong skill between two similar ones. The fix?",
              options: [
                "Delete one of them",
                "Make their descriptions more distinct and specific",
                "Give them the same name",
                "Put both in CLAUDE.md"
              ],
              answer: 1,
              explanation: "Confusion comes from too-similar descriptions. Distinct, specific descriptions help Claude choose and prevent conflicts."
            },
            {
              q: "Your personal 'code-review' skill is ignored while an enterprise 'code-review' exists. Why?",
              options: [
                "Personal skills are disabled by default",
                "Enterprise skills are higher priority and override same-named personal skills",
                "Your skill failed validation",
                "Enterprise skills load faster"
              ],
              answer: 1,
              explanation: "Priority is Enterprise → Personal → Project → Plugins, so the enterprise skill wins. Rename yours or talk to your admin."
            },
            {
              q: "A plugin is installed but its skills don't appear. First thing to try?",
              options: [
                "Reinstall the operating system",
                "Clear the cache, restart Claude Code, and reinstall the plugin",
                "Move the skills to CLAUDE.md",
                "Disable all other skills"
              ],
              answer: 1,
              explanation: "Clear cache, restart, and reinstall. If they still don't appear, the plugin structure is likely wrong — use the validator."
            },
            {
              q: "A skill's script fails to run during execution. Likely fix?",
              options: [
                "Add it to allowed-tools",
                "Run chmod +x on the script to give it execute permission",
                "Rename the script to SKILL.md",
                "Convert it to YAML"
              ],
              answer: 1,
              explanation: "Scripts need execute permission — run chmod +x. (Also check dependencies and path separators for runtime errors.)"
            },
            {
              q: "What path-separator practice prevents cross-platform skill failures?",
              options: [
                "Use backslashes on Windows",
                "Use forward slashes everywhere, even on Windows",
                "Use absolute Windows drive paths",
                "Avoid paths entirely"
              ],
              answer: 1,
              explanation: "Use forward slashes everywhere — even on Windows — to avoid path-separator runtime errors."
            }
          ]
        }
      ]
    }
  ]
};
