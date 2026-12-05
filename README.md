# Sudora Consulting – verkkosivut

Yksinkertaiset staattiset sivut (HTML + CSS), jotka julkaistaan ilmaiseksi **GitHub Pagesissa**.
Ei asennettavia työkaluja – riittää tekstieditori (esim. VS Code tai Notepad) ja selain.

## Rakenne

| Tiedosto | Mitä |
|---|---|
| `index.html` | Etusivu |
| `palvelut.html`, `meista.html`, `yhteystiedot.html` | Välisivut |
| `_pohja.html` | **Pohja uusille sivuille** – sisältää kaikki valmiit palikat |
| `assets/css/style.css` | Kaikki tyylit. Värit ja fontit tiedoston alussa (`:root`) |
| `assets/js/main.js` | Mobiilivalikko ja animaatiot (ei tarvitse koskea) |

## Uuden välisivun tekeminen

1. Kopioi `_pohja.html` ja nimeä se, esim. `ratkaisut.html` (pienet kirjaimet, ei välilyöntejä/ääkkösiä).
2. Vaihda `<title>`-rivi ja sivun pääotsikko.
3. Kirjoita tekstit palikoihin. Palikat on merkitty kommenteilla `<!-- ===== PALIKKA: ... ===== -->`.
   Poista turhat, kopioi tarvittavat. Käytössä olevat palikat:
   - **Page-hero** – sivun otsikko ja ingressi
   - **Leipäteksti** – kappaleet ja luettelot
   - **Kaksi saraketta** – teksti + kuva
   - **Kortit** – 2–4 laatikkoa ikoneineen (emoji)
   - **Vaiheet** – numeroituva prosessi
   - **Lainaus**, **Korostuslaatikko**, **Numerot**, **CTA**
4. Halutessasi lisää sivu navigaatioon: jokaisen sivun `NAVIGAATIO`-kohtaan uusi rivi
   `<li><a href="ratkaisut.html">Ratkaisut</a></li>`.
   (Sivu toimii myös ilman nav-linkkiä – sen voi jakaa suoralla osoitteella.)
5. Esikatsele: tuplaklikkaa tiedostoa, se aukeaa selaimeen. Päivitä selain (F5) muutosten jälkeen.
6. Julkaise (ks. alla).

**Muotoiluvinkit:** `<span class="gradient-text">sana</span>` = liukuväriteksti,
`<strong>` = lihavointi, `class="muted"` = himmeämpi teksti, `class="reveal"` = liukuu näkyviin rullatessa.

## Esimerkkejä-osio (alavalikko)

Yläpalkin **Esimerkkejä**-kohdan alavalikko ja Esimerkkejä-sivun kortit luetaan yhdestä listasta:
`assets/js/esimerkit.js`. Navigaatioon ei siis tarvitse koskea uutta aihetta lisätessä.

| Tiedosto | Mitä |
|---|---|
| `esimerkit.html` | Kokoomasivu, kortit tulevat automaattisesti listasta |
| `esimerkit-automaatio.html` | Automaatio-esimerkit |
| `esimerkit-gdpr.html` | GDPR-esimerkit |
| `esimerkit-tekoaly.html` | Tekoäly / LLM -palvelut ja -esimerkit |

**Tekstin muokkaus:** avaa sivu ja kirjoita tagien väliin, esim. `<p>oma teksti tähän</p>`.
Esimerkkisivuilla jokainen tapaus on `<div class="example">`-lohko (Ongelma → Ratkaisu → Hyöty).
Uusi tapaus = kopioi yksi lohko ja muuta tekstit.

**Uusi aihe (esim. Tietoturva):**
1. Kopioi `esimerkit-automaatio.html` → `esimerkit-tietoturva.html` ja muuta tekstit.
2. Lisää `assets/js/esimerkit.js`-listaan rivi:
   ```js
   { nimi: "Tietoturva", sivu: "esimerkit-tietoturva.html", ikoni: "🛡️", kuvaus: "Lyhyt kuvaus." },
   ```

## Julkaisu GitHub Pagesiin (kerran)

1. Luo GitHubissa uusi repo: **New repository** → nimi esim. `sudoraconsulting` → **Public** → älä lisää README:tä → *Create*.
2. Tässä kansiossa komentorivillä:
   ```
   git remote add origin https://github.com/KAYTTAJANIMI/sudoraconsulting.git
   git push -u origin main
   ```
   (Kirjautumisikkuna aukeaa selaimeen ensimmäisellä kerralla.)
3. GitHubissa repo → **Settings** → **Pages** → *Source: Deploy from a branch* → Branch `main`, kansio `/ (root)` → **Save**.
4. Noin minuutin päästä sivut ovat osoitteessa
   `https://KAYTTAJANIMI.github.io/sudoraconsulting/`

## Päivittäminen jatkossa

```
git add .
git commit -m "Lisätty ratkaisut-sivu"
git push
```
Muutokset näkyvät netissä noin minuutissa.

**Ilman komentoriviä:** GitHubin sivulla voi avata tiedoston ja painaa kynä-ikonia muokataksesi,
tai *Add file → Upload files* ladataksesi uuden sivun. Tallennus (*Commit changes*) julkaisee muutoksen.
