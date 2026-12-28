---
titulo: "NoA-SALES_AI"
resumen: "Sales agent that handles the chat, shows the catalog and passes to the human seller only the customers who are ready to buy."
estado: construccion
estado_etiqueta: "Proof of concept validated"
sector: "Fashion e-commerce"
cliente_anonimizado: "fashion boutique"
stack: ["n8n", "Supabase (PostgreSQL)", "OpenAI API", "Claude API", "WhatsApp Business API", "Meta Graph API", "Telegram Bot API"]
problema: "In a fashion boutique that sells by chat, the seller answered the same things dozens of times a day: prices, sizes, colors. Customers ready to buy got mixed with the curious ones, and a late reply meant a lost sale."
solucion: "An orchestrator agent in n8n decides on each message which tool to use. It searches the catalog with photos and videos in Supabase and talks with the customer. In parallel, a second model scores purchase intent with a cumulative rubric from 0 to 100. When the score goes over 80 and the customer is in the closing stage, the system sends the human seller a summary of the case and mutes the bot while the person takes over."
resultado_reportado: "8% more sales and 35% of customer service time freed up, with about 200 messages a day."
orden: 3
---

## Where it really stands

The concept was validated end to end on Telegram: conversation, catalog with photos, scoring and handover to the seller. The migration to WhatsApp Business API is in progress and not active yet. That is why the project is labeled a proof of concept and not a system in production.

## Decisions that matter more than the stack

- **A rubric with caps, not a free number.** Each signal adds a fixed value and has a maximum number of repeats: curiosity, interest, trust and closing. Without an explicit closing signal the score does not go over 70, so nobody reaches the seller just by asking many questions.
- **From a switch to a table.** The first version marked the customer with an "already sent to the seller" switch. Since the score is cumulative and never goes down by itself, any later greeting fired the notification again. The redesign, already decided and still to be connected to the flow, replaces the switch with an opportunities table: one row per purchase attempt, with opening, closing and status.
- **The webhook does not trust the caller.** In the migrated flow, every incoming WhatsApp message is validated with Meta's HMAC signature before it is processed.
- **Audit before migrating.** The migration to WhatsApp included an audit of the Meta Business account through the Graph API (portfolios, WhatsApp accounts, numbers and system users) to know exactly which assets existed before connecting anything.

## What is left

Finish the WhatsApp migration and redesign how the seller closes an opportunity without the buttons they had on Telegram.
