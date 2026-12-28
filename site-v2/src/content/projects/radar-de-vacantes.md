---
titulo: "Job Radar"
resumen: "Finds job openings in their first days, straight from company hiring systems, and sends Telegram alerts only for the ones worth reading."
estado: listo
estado_etiqueta: "Running on its own every day"
sector: "Own project · Public repository"
stack: ["Python", "Pydantic", "GitHub Actions", "Telegram Bot API", "pytest", "GitHub Pages"]
problema: "Looking for work on job boards has two flaws. Some listings stay online after the opening is gone, and boards repost late, so by the time a listing shows up the line of candidates is already long. Checking each company careers page by hand does not scale."
solucion: "The most used hiring systems (Greenhouse, Lever and Ashby) publish their openings in public JSON feeds, the same source that feeds each company careers page. The radar reads those feeds several times a day with GitHub Actions, normalizes them to one schema, removes duplicates, runs a cheap prefilter on title and location, and scores what survives against a professional profile. Only recent candidates arrive as Telegram alerts. Everything else is recorded with the reason it was discarded."
resultado: "41 automatic runs over 14 days in a row, with no intervention. 2,391 openings recorded from 28 companies and 3 hiring systems. Of those, 327 passed the prefilter, 48 reached the minimum score and 3 became alerts. Zero duplicate keys in the record and 595 closed openings detected. 45 automated tests."
resultado_corte: "4 October 2026"
snippet_lenguaje: "python"
snippet_descripcion: "How the level of a role is recognized from its title. The decision is in the order of the list: it is checked from highest to lowest, so a title with two markers takes the highest one and \"Semi-Senior\" counts as mid level, not senior."
snippet_codigo: |
  # ORDER matters: checked from highest to lowest. "Sr. Engineer II"
  # has two markers and the highest must win; "Semi-Senior" is mid, not senior.
  _NIVELES: list[tuple[str, re.Pattern[str]]] = [
      ("top", re.compile(r"\b(staff|principal|head of|director|vp|vice president|chief|cto)\b")),
      ("lead", re.compile(r"\b(lead|manager|gerente|lider|architect|arquitecto)\b")),
      ("mid", re.compile(r"\b(semi[- ]?senior|ssr|mid|mid[- ]level|intermediate)\b")),
      ("senior", re.compile(r"\b(senior|sr|iii|iv|l4|l5)\b")),
      ("mid", re.compile(r"\b(ii|l3)\b")),
      ("intern", re.compile(r"\b(intern|internship|practicante|pasante)\b")),
      ("junior", re.compile(r"\b(junior|jr|entry[- ]level|trainee|associate|early career)\b")),
  ]


  def nivel_del_titulo(titulo_norm: str) -> str:
      for nombre, patron in _NIVELES:
          if patron.search(titulo_norm):
              return nombre
      return "sin_marca"
repo_url: "https://github.com/juanftoro2006/Radar_Vacantes"
orden: 4
---

## Decisions that matter more than the stack

- **Cheap filter before expensive filter.** The prefilter and the score are text search: zero cost and repeatable results. Only what survives would reach an analysis with a language model. The other way round means paying for expensive judgment to find out that an accounting job is not a developer job.
- **Allow list, never block list.** The first version blocked a list of countries and let everything else through as "remote". `Sweden (Remote)` got through. There are 190 countries and a block list always has a hole. Now a location passes only if it names an eligible place or if it is remote with no place named.
- **Discarding, flagging a gap and flagging a risk are different things.** A legal requirement from another country discards. A years-of-experience requirement is flagged as a gap, because it can be negotiated with evidence. Advanced English is flagged as a risk. Mixing the three into one number erases that difference.
- **No silent discards, no silent outages.** Everything downloaded is recorded with its reason. And the summary arrives every day even with no candidates: if one day it does not arrive, the radar is down.

## The mistake that changed the design

The first version cut descriptions to 3,500 characters "to save tokens". The score ended up reading the company introduction instead of the requirements. An opening asking for n8n, Python and OpenAI scored 4.7 and never showed up; with the full text, the same scoring gave it 7.3. The rule that stayed: never trim the input of the cheap filter. Trimming, if needed, is the job of the layer that pays for tokens.

## Where it comes from

It started as an n8n flow with Google Sheets. It stopped running the day access to the server was lost, and the only symptom was that I stopped seeing openings. The current version was rewritten in Python on GitHub Actions, with automated tests and no server to maintain.
