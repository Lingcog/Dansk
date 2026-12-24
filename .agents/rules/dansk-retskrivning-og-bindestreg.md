# Dansk retskrivning: stort begyndelsesbogstav og ingen em-dash

Disse regler gælder altid i al dansk UI-tekst, overskrifter, faner, knapper, kort, diagrammer, forklaringer og opgaver i appen:

1. **Stort begyndelsesbogstav (dansk retskrivning, aldrig engelsk Title Case):**
   - Kun det **første ord** i en sætning, overskrift, knap, fane eller label samt **egennavne** (fx `Danmark`, `Kraków`, `Klods-Hans`, `WSJP`) skrives med stort begyndelsesbogstav.
   - Skriv **aldrig** ord med stort efter `og`, `&`, `,`, `/` eller `-`.
   - Eksempler:
     - Rigtigt: `Ordstilling & sætningsbygning`, `Præfikser & projektøren`, `Køn, mængde & tælling`, `Polsk ordstilling - fra dansk V2 til polsk flow`.
     - Forkert: `Ordstilling & Sætningsbygning`, `Præfikser & Projektøren`, `Køn, Mængde & Tælling`.

2. **Ingen em-dash (`—`):**
   - Brug **aldrig** em-dash (`—`, U+2014) i tekst, titler, forklaringer, feedback eller datafiler.
   - Brug i stedet almindelig dansk bindestreg (`-`) med mellemrum omkring (` - `).
   - **Teknisk advarsel (regex):** Hvis en bindestreg indgår i et regex-tegnfelt (`[...]`), skal den altid escapes som `\-` (eller placeres helt til sidst før `]`), så der aldrig utilsigtet dannes et tegn-interval (som `:-–`).
