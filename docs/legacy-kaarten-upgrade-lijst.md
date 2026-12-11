# Legacy-kaarten — upgrade naar v3-validatie

**Branch:** `integration/6sets-v3`  
**Datum:** 11 dec 2026  
**Definitie legacy:** zichtbare kaarten waarvoor `tekstVersie` ≠ `3.0` en/of `afbeeldingStatus` ≠ `v3` (zelfde regel als `scripts/validate-v3-gesprekskaarten.mjs`).

**Totaal:** 31 kaarten (na verwijdering teasers `GK_MM_10`, `GK_MM_12`, `GK_MM_15` uit de site; Richard’s eerdere telling van 34 legacy omvatte die drie).

| Kaart-ID | Set | Titel (NL) | Reden | Upgrade nodig |
|----------|-----|------------|-------|----------------|
| GK_MM_07 | morele-moed-teaser | De goedkope stage in het buitenland | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_MM_08 | morele-moed-teaser | De verdiende vakanties | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_MM_09 | morele-moed-teaser | Het onderzoek naar dierproeven | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_MM_11 | morele-moed-teaser | Grappen | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_NM_01 | nucleaire-geneeskunde | Dertig minuten geleden | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_NM_02 | nucleaire-geneeskunde | De eerste die het vraagt | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_NM_03 | nucleaire-geneeskunde | Waar zij het voor ruilde | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_NM_04 | nucleaire-geneeskunde | Tussen de compressies | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_RI_01 | onderzoeksintegriteit | De volgorde van de namen | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_RI_02 | onderzoeksintegriteit | De extra naam op de lijst | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| GK_RI_03 | onderzoeksintegriteit | Hetzelfde resultaat, twee keer | afbeeldingStatus ≠ v3 (oud) | v3-afbeelding + `afbeeldingStatus: v3` |
| etz-01 | passende-zorg | Roken met zuurstof en drugsgebruik tijdens opname | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-02 | passende-zorg | “Het was maar een grapje” | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-06 | passende-zorg | Reanimatie | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-09 | passende-zorg | Gastvrijheid versus rust | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-11 | passende-zorg | Bescherming door zwijgen | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-14 | passende-zorg | De onrust en de VBI | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-16 | passende-zorg | Het ‘onzichtbare’ wachten | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-18 | passende-zorg | De strijd om de telefoon | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-21 | passende-zorg | De rek is eruit | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-23 | passende-zorg | De gebroken heup en de kwetsbare wil | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-26 | passende-zorg | De paradox van de regels | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-28 | passende-zorg | Het recht om te weigeren | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-31 | passende-zorg | De vergeten meting | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-33 | passende-zorg | Het risico van een laatste slok | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-36 | passende-zorg | Verplaatsing door plaatsgebrek | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-42 | passende-zorg | Protocol versus menselijke maat | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-43 | passende-zorg | De stilte na de storm | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-46 | passende-zorg | De grens van goede bedoelingen | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-47 | passende-zorg | De stem van de naaste | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |
| etz-49 | passende-zorg | De aanname van alcohol | tekstVersie ≠ 3.0 (ETZ A5); afbeelding oud | tekst v3.0 + v3-afbeelding |

**Noot:** De vier overgebleven teaser-kaarten (`GK_MM_07`–`09`, `11`) hebben wel `tekstVersie: 3.0` maar nog `afbeeldingStatus: oud`. De Word/PDF-teaser-download (`GK_MM_Teaser_NL.docx` / `GK_MM_Teaser_EN.pdf`) moet Richard handmatig synchroniseren met **4** kaarten op de site (niet 7 of 15).