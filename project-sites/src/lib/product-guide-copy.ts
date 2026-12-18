// Project guides intentionally do not live in the technical journal's post store.
export const guideCopy = {
  "edit-existing-design-with-ai": {
    "sections": [
      [
        "Define what a successful edit leaves unchanged",
        "If the team approved the checkout screen and asks for one label to change, you don't need a new mockup. You need to verify that the requested label changed and that the parts already approved still match the original."
      ],
      [
        "Give the editor a change and a boundary",
        "Take a checkout screen and ask: “Change ‘Continue’ to ‘Review order’. Keep the button component and layout. Leave the order summary alone.” Judge the editing result against each constraint separately. A polished result still fails this brief if it changes the order summary or swaps out the approved button."
      ],
      [
        "Know when you actually need a prototype",
        "If the team needs to click through an entirely new checkout flow, an interactive prototype may be the right output. Figma describes Make as a way to turn prompts and designs into web apps or functional prototypes. For a revision to approved work, ask to review before and after side by side. Check that reusable components and their variants survive, and that typography and the rest of the frame remain as specified."
      ],
      [
        "Where Dizzy is headed",
        "Dizzy is being built as a standalone design editor that accepts voice and text. The goal is to show the requested change and protect the parts of the design you named. Editable Figma interchange is a goal, not a confirmed release feature. This example is an acceptance test, not a benchmark or a live demo."
      ]
    ],
    "sources": [
      [
        "Figma’s guide to Make",
        "https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make"
      ]
    ],
    "cta": "/#waitlist",
    "ctaText": "Join the free waitlist"
  },
  "github-project-interview-prep": {
    "sections": [
      [
        "Pick one flow, not your whole stack",
        "Choose a flow you can explain end to end, such as creating a booking or deploying a service. Identify where the work starts, what changes, and which test or log you can use to show the outcome. Bring one example rather than a list of libraries."
      ],
      [
        "What DevContext is for",
        "DevContext is designed to turn a repository into a project-specific interview prep guide. Use it to find decisions worth discussing and questions to rehearse. Read the linked files yourself before treating a generated explanation as true."
      ],
      [
        "Ask questions that force you back to the code",
        "Start with “Where does this request enter?” Then ask “What goes wrong if the second operation fails?” and “Which test would catch it?” Look up the answer in the repo, close the report, and explain it in your own words."
      ],
      [
        "When a regular code assistant is enough",
        "GitHub Copilot can answer questions about a repository. If you only need to find a handler or understand a file, start there. Use the DevContext workflow when you want to turn those findings into a practice session built around what you personally did and can defend."
      ]
    ],
    "sources": [
      [
        "GitHub: Using Copilot to explore a codebase",
        "https://docs.github.com/en/copilot/tutorials/explore-a-codebase"
      ]
    ],
    "cta": "/",
    "ctaText": "Explore DevContext"
  },
  "email-triage-vs-gmail-filters": {
    "sections": [
      [
        "Keep the filters that already work",
        "A recurring receipt or newsletter is usually a matching problem. Gmail filters can label or archive incoming messages automatically. A rule is easy to explain and cheap to maintain when the sender or subject reliably tells you what the message is."
      ],
      [
        "Reserve triage for threads that need reading",
        "A customer can ask for an updated quote near the end of an otherwise routine reply. A sender-based rule won’t tell you what changed. SortMail explores a review-first workflow: surface the request, the proposed deadline, and what may need a response."
      ],
      [
        "Use one thread as a test",
        "Take a non-sensitive thread with an old date and a later correction. Write down the current deadline, who owes the next step, and the line that supports each. A summary that picks the old date or assigns the action to the wrong person hasn’t saved you time."
      ],
      [
        "Keep decisions with the reader",
        "Open the original message before sending a suggested response or relying on an extracted deadline. SortMail is a project showcase; the examples here explain the intended workflow, not a verified service-level or inbox automation guarantee."
      ]
    ],
    "sources": [
      [
        "Gmail Help: Create rules to filter emails",
        "https://support.google.com/mail/answer/6579?hl=en"
      ]
    ],
    "cta": "/",
    "ctaText": "Explore SortMail"
  },
  "local-first-focus-assistant": {
    "sections": [
      [
        "The useful moment is when you get interrupted",
        "After a call, you may remember the project but not the next action. A timer tells you how long you worked. A focus assistant should help you find your place and leave you in charge of what it can see."
      ],
      [
        "What AXIOM OS explores",
        "AXIOM OS is a concept for a desktop companion that relates work activity to goals and helps you return to the task. Local-first is a design direction, not a blanket guarantee about deployed data handling or power consumption."
      ],
      [
        "A refocus workflow worth testing",
        "Choose one project goal and write a next action before a meeting. After the interruption, ask whether the assistant can surface that next action without opening unrelated files. Then check whether you can turn the assistance off or remove its context."
      ],
      [
        "When a timer is enough",
        "If the problem is remembering to take breaks, use a timer. If the problem is recovering decisions and next steps, test whether the extra context actually saves time. Ask what stays local, what gets sent out, and what you can delete before trusting any tool with work data."
      ]
    ],
    "sources": [],
    "cta": "/",
    "ctaText": "Explore AXIOM OS"
  },
  "offline-log-review": {
    "sections": [
      [
        "Choose for the environment, not the feature list",
        "An isolated system may not allow you to ship raw logs to a hosted service. Start with the policy and the question you want to answer. For a narrow review of a local export, you may not need a continuously running central platform."
      ],
      [
        "Where OSA fits",
        "OSA is a prototype for reviewing logs locally and flagging unusual patterns for human review. It’s intended to narrow down what an analyst reads first. An anomaly is a candidate to investigate, not proof that something went wrong."
      ],
      [
        "Use a small fixture first",
        "Try the workflow on an approved synthetic export with normal events, one expected spike, and one unusual sample. Check that the resulting view helps you locate the original events and that any sensitive fields you expect to leave out are absent."
      ],
      [
        "Where it stops",
        "If you need long-term retention, organization-wide alerting, or audit-ready access controls, evaluate a managed internal platform against those requirements. Don’t treat a local review tool as a substitute for them."
      ]
    ],
    "sources": [],
    "cta": "/",
    "ctaText": "Explore OSA"
  },
  "network-inventory-change-tracking": {
    "sections": [
      [
        "Inventory is a recurring question",
        "Once you know what your team operates, the useful question becomes what changed. A spreadsheet can record assets, but the next reviewer needs to see what’s new, what’s gone, and what merely changed names or addresses."
      ],
      [
        "Where Revealr fits",
        "Revealr is a network inventory prototype for environments you own or are authorized to manage. Its showcase emphasizes saved results and comparison over time. It isn’t a managed monitoring service or proof that an inventory covers every asset."
      ],
      [
        "What a useful handoff looks like",
        "Compare two approved snapshots and document one meaningful difference. Add an owner, the expected change or ticket if one exists, and a next action if it doesn’t. Separate a confirmed inventory change from an item that still needs human verification."
      ],
      [
        "When you need a different tool",
        "If you need corporate asset lifecycle management, purchase records, ownership approval, or alerting across sites, use a platform built for that job. Keep the inventory prototype focused on making changes easier to review in a controlled environment."
      ]
    ],
    "sources": [],
    "cta": "/",
    "ctaText": "Explore Revealr"
  }
} as const;
