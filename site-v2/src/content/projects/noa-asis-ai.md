---
titulo: "NoA-ASIS_AI"
resumen: "Turns a meeting recording into an executive summary with decisions, owners and tasks, delivered on Telegram."
estado: construccion
estado_etiqueta: "Pilot with real users"
sector: "Own product (SaaS)"
stack: ["n8n", "AssemblyAI", "Claude API", "Supabase (PostgreSQL)", "FastAPI", "Google Drive API", "Telegram Bot API", "Railway", "Render"]
problema: "A meeting produces decisions, owners and tasks, but minutes are rarely written. A few days later nobody remembers who agreed to what. Taking notes by hand distracts the note taker, and nobody listens to the full recording again."
solucion: "The user sends the audio on Telegram or uploads it to a Google Drive folder. The system checks that the user is authorized and has minutes left, transcribes with AssemblyAI, generates the summary with Claude against an output contract and delivers it on Telegram. Balance and usage are tracked in Supabase. It is a 65-node flow in n8n, supported by my own FastAPI microservice that calculates the audio length."
orden: 2
---

## Why it is still in progress

It is a product in pilot, not a closed case. It has no business result to show yet, so this page has no results section. What it does have is more than 40 documented architecture decisions, each with the problem, the alternatives and the reason for the choice.

## Decisions that matter more than the stack

- **Change the channel instead of fighting the operating system.** iOS blocks the microphone for third-party apps while a phone call is active, with no exception. Instead of building a bridge app, I changed the input: the user uploads the recording to a Drive folder and a trigger processes it.
- **One trigger for all clients.** The easy option was one Drive node per client, but every new client would mean touching the flow in production. It was solved by polling the Drive changes API and keeping a table in Supabase that says who owns each folder. Adding a client means adding a row, not editing the flow.
- **Charge after delivery, not before.** In the first version, usage was recorded before the summary. If the summary failed after charging, a retry was impossible. Now the charge happens when the summary has arrived, and audio that turns out not to be a meeting is not charged.
- **Each file goes in only once.** The idempotency key for usage is the file ID in Drive. Sending the same audio again does not create a second charge.
- **No silent failures.** Calls to external services have their own error branch, with a notice to the user and an alert to the operator.

## What is left

Close the pilot with the current users and define a measurable exit criterion for each phase. When there is real usage data, it will be published here.
