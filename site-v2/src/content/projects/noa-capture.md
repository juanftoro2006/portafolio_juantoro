---
titulo: "NoA-CAPTURE"
resumen: "Reads the DIAN electronic invoices that arrive by email, extracts the data and puts it in the accounting sheet with no typing."
estado: listo
estado_etiqueta: "One month in real operation"
sector: "Construction industry"
cliente_anonimizado: "construction company"
stack: ["Python", "IMAP", "XML UBL 2.1", "Claude API (vision)", "Google Sheets API", "GitHub Actions", "Pydantic"]
problema: "The accounting assistant of a construction company opened each email, downloaded the attachment, looked for the fields of the electronic invoice and typed them by hand into two different sheets: the invoice register and the purchases sheet. The same data was typed twice, every day, with the risk of error that brings."
solucion: "A Python pipeline that connects to the company mailbox over IMAP (inbox and spam), downloads the ZIP attachments and reads the official XML from DIAN, the Colombian tax authority (UBL 2.1 standard). When the XML is missing or incomplete, a vision model (Claude) reads the PDF as a backup. Before writing, it removes duplicates by CUFE, the unique fingerprint DIAN gives each invoice. Then it writes one row in the invoice sheet and another in the purchases sheet. It runs on its own, Monday to Saturday, on GitHub Actions."
resultado: "261 electronic invoices processed in the month of operation with the client. 205 were read straight from the XML, deterministically. The other 56 (21%) had no usable XML and the vision model recovered them by reading the PDF."
orden: 1
---

## Decisions that matter more than the stack

- **Deterministic first, probabilistic second.** The DIAN XML is exact data: a parser reads it and no model is asked anything. AI comes in only when the XML is missing or incomplete. That way almost 80% of the invoices do not depend on a model or spend tokens, and AI is focused where it adds value.
- **Read the mail without leaving a trace.** The client set a non-negotiable rule: the system can never mark an email as read, because the team uses that status to work. It was solved by reading with `BODY.PEEK[]`, which downloads the message without changing its status. It also checks the spam folder.
- **The deduplication key comes from the authority, not from me.** DIAN generates the CUFE when it signs the invoice. Using it as the key avoids inventing one from number and supplier, which breaks with the first typo from the issuer.
- **Validate at the edge.** Every invoice goes through a Pydantic model before it is written. A badly formed field fails there, with a clear message, and never reaches the accounting sheet.

## What I learned and would do differently

A deduplication key only protects what manages to have a key. Documents where extraction failed completely never got a CUFE, so the filter did not see them and they were processed again on every run. The lesson: the failure case also needs its own identity (for example, the ZIP file name), not only the successful case.

## About the time saved

This is an estimate, not a measurement. At 8 minutes per invoice for the full manual process (open the email, open the PDF, find the fields and type them), the 261 invoices of the month equal about 35 hours of typing.
