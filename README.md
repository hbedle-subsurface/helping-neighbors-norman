# Helping Neighbors Norman (Vecinos que Ayudan)

A picture-first help directory for Norman, Oklahoma, built for people who may not read well in Spanish.
English is the default language, with a Spanish (Español) button at the top. A link with `?lang=es` at the end opens it in Spanish.

Web address: https://helping-neighbors.org/ (see "Using the helping-neighbors.org address" below). Until that is set up, the page is at https://hbedle-subsurface.github.io/helping-neighbors-norman/

A project of First Congregational Church of Norman, UCC.

## What people can do

- Tap a big picture (food, a place to stay, health, and so on). The name of the picture is spoken aloud.
- Tap **Ver toda la lista / See the whole list** (just under the search box) to see every listing by topic, or **Print the whole list / Imprimir toda la lista** to open a black-and-white PDF of the whole list to print or save.
- On each topic page, tap **Print this list / Imprimir esta lista** to print that topic as a black-and-white, landscape table, the same layout as the whole-list PDF. On the whole-list page, each topic also has its own **Print this part** button, which prints the same way.
- Tap **Choose what to print / Elegir qué imprimir** (home page, each topic page and the whole-list page) to pick several topics and the towns to include, for example just Food and A place to stay, only in Norman. A preview shows exactly what will print.
- Every list is in A-to-Z order by the name shown in the chosen language. A leading "The" is skipped, as in a phone book (The Mission is under M). Area subheadings (Norman, East Norman, Moore...) stay in place, and listings are A to Z under each one.
- Tap the speaker on any listing to hear its name, address, hours and phone number read in Spanish.
- Tap Llamar to call, Mapa for directions, Sitio web for the website (when we have one), or **Text** or **WhatsApp** to send the listing to someone. Text opens the phone's own Messages app (iPhone or Android) with the listing filled in; the person picks who to send it to. On a Windows computer, which usually cannot send texts, the listing is copied so it can be pasted into an email.
- Tap **McFarlin UMC's full Community Resource List** (home page and whole-list page) to open McFarlin United Methodist Church's page with their full list, which they update often. It is also printed in the box at the top of every printout and PDF. The address is `MCFARLIN_LIST` near the top of the script in `index.html`.
- Tap **Add a place or fix a listing / Agregar un lugar o corregir datos** to send a place that is not on the list, or a correction (see "The Add a place or fix a listing form" below).
- Tap 911, 988 or 211 at the bottom of the home page.
- Tap a language button (فارسی, پښتو, Tiếng Việt, 中文) for a one-page help sheet in that language.
- Type or speak a word to search (the microphone shows only on phones that support it).

The voices are the ones built into the person's phone or computer, so they cost nothing.
The site automatically picks the most natural-sounding voice the device has: "Natural" voices in Microsoft Edge,
Google voices in Chrome and on Android, and "Enhanced" or "Premium" voices on iPhone and Mac. The older robotic voices are used only
when nothing better is installed. Long readings are spoken one sentence at a time, which sounds smoother.

To get better voices on a device:
- **iPhone/iPad:** Settings, Accessibility, Spoken Content, Voices, choose English or Spanish, then download a voice marked Enhanced or Premium.
- **Android:** Settings, search "text-to-speech", choose Speech Services by Google, then install the English and Spanish voice data.
- **Windows:** opening the site in Microsoft Edge gives the most natural voices.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: layout, pictures, audio, search, sharing |
| `data.js` | All listings, in Spanish and English side by side. **This is the file you edit to update the list.** |
| `detained.js` | The "Si detienen a alguien" section (steps, consulates, links) in Spanish and English. **Needs review by an immigration attorney before the site is public.** |
| `fcc-logo.jpeg` | Church logo shown in the footer |
| `helping-neighbors-flyer.pdf` | The one-page flyer (English and Spanish) that advertises the site, for offices, clinics, schools and churches to print and post. The home page's "Help spread the word" box links to it. To update it, export the flyer design as a PDF and replace this file, keeping the same name |
| `logo.svg` | The Helping Neighbors logo (indigo heart with a white house and red door), as a sharp vector file with a see-through background. Used as the browser-tab icon; the header shows the same drawing inside a white circle. Use this file for flyers and print, at any size |
| `apple-touch-icon.png` | The logo as the icon when someone adds the site to their phone's home screen |
| `logo-share.png` | The picture that shows up when someone sends a link to the site by text, WhatsApp or email |
| `help-list-en.pdf`, `lista-de-ayuda-es.pdf` | The whole list for printing, in English and Spanish: landscape, black and white, 11-point text, a gridded table for each category, A to Z. The "Print the whole list" button opens the one that matches the language in a new tab, where it can be printed or saved. These are made from `data.js` and `detained.js` by `build-pdfs.js`, so rebuild them when the list changes |
| `build-pdfs.js` | Rebuilds the two whole-list PDFs from the same print table the site uses, so they always match the "Print this list" printouts. Needs Node.js and Playwright: run `npm install playwright`, `npx playwright install chromium`, then `node build-pdfs.js` in this folder |
| `help-sheet-farsi.pdf`, `help-sheet-pashto.pdf`, `help-sheet-vietnamese.pdf`, `help-sheet-chinese.pdf` | One-sheet (front and back) help pages in Farsi, Pashto, Vietnamese and Chinese (Mandarin): emergency numbers, an "I need an interpreter" line to show in English, immigration legal help, refugee support, English classes, community groups, basic rights and a QR code to the full list. Linked from the "Help sheets in other languages" buttons on the home page. **Translations need review by a native speaker before wide sharing.** |
| `listings-without-website.csv` | Listings that do not have a website yet. Fill in the last column as you find them, then add each one to `data.js` as `"w":"example.org"` |

## Updating a listing

Open `data.js`. Each listing looks like this:

    {"n":"Crosspointe Church","a":"2601 SE 24th","p":"405-329-0823",
     "d":{"en":"Fridays 8:30-11:30...","es":"Viernes 8:30-11:30..."},
     "cats":["food"],"t":"norman","g":{"en":"Norman","es":"Norman"}}

- `n` name (`ns` is the Spanish name, only if it differs), `a` address (`as` Spanish address, only if it differs)
- `p` phone, `w` website, `e` email
- `d` details: hours and rules, English and Spanish
- `cats` which picture buttons it appears under: food, shelter, health, money, mental, general, children, clothing, transport, seniors, newcomers, pets
- `t` the town, used by "Choose what to print": `norman`, `east` (East Norman, Noble & Lexington), `moore` (Moore & south OKC), `okc` (Oklahoma City), `other` (Blanchard, Newcastle, Texas) or `any` (no street address: phone lines, online help, or groups that serve the whole area). These were filled in from each address, area subheading and name; please correct any that are wrong. A new listing without `t` is sorted by its address
- `g` the subheading inside a topic (on the "New to the U.S." page: Immigration legal help, Support groups and information, English classes and schools, Places of worship in other languages; on Rent and bills: Rent & utilities, Free tax help). Subheadings are only used on those two pages, so a listing's subheading never shows up in its other topics. Food & meals is grouped by `t` (town) instead, so every food listing gets a town heading and none lands under "Other"
- Listings can be in any order in `data.js`: the site always shows them A to Z

Change the English and Spanish text together so the two stay in step.

### Writing text that reads aloud well

The Listen button reads the text with the phone's own voice. To keep it clear:

- Write days in full: "Monday–Friday", "lunes a viernes" (not "M–F").
- Times like "8:30 a.m." and "5 p.m." are fine. The voice says "8:30 in the morning" / "8:30 de la mañana".
- Phone numbers are read digit by digit. House numbers are read in pairs in English (2540 is "twenty-five forty").
  In Spanish they are read as a whole number ("dos mil quinientos cuarenta"). To change either, edit `HOUSE_NUMBERS` near the top of the speech section in `index.html`.
- Common short forms (N., E., NW, St, Ave, Blvd, Ste, OKC, I-35, Hwy) are spoken as full words automatically.

## Turning on GitHub Pages

Settings, then Pages, then choose the main branch and the root folder. The page appears in about a minute.

## Using the helping-neighbors.org address

The site, its share links (Text, WhatsApp) and the printouts and PDFs all use https://helping-neighbors.org/. To make that address open the site:

1. Where you bought the domain, add these DNS records: four **A** records for `@` pointing to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, and a **CNAME** record for `www` pointing to `hbedle-subsurface.github.io`.
2. In GitHub: Settings, then Pages, then type `helping-neighbors.org` under Custom domain and Save. After the check passes (it can take up to a day), tick **Enforce HTTPS**.

Once that is done, the old github.io address forwards to helping-neighbors.org on its own, so old links and the QR codes on the language help sheets keep working.
The language help sheets (Farsi, Pashto, Vietnamese, Chinese) still print the old github.io address. They keep working through that forwarding, and can be updated with the new address the next time they are remade.

## Credits

Thank you to everyone who helps us gather this information and keep it up to date. The thanks appear in the footer of the page (in `index.html`, under `thanks`).

## The "Si detienen a alguien" section

Immigration law and policy change often, so this section keeps to a few basic points and sends people to trusted
sources that keep their own information current and work in Spanish and other languages.
Please do not add step-by-step legal instructions here; add a link to a trusted source instead.

It has: immigration lawyers, short basics for when a family member is detained, the immigration court case phone line
(English and Spanish, 24 hours), the consulates of Mexico, Guatemala, Honduras and El Salvador, four basic rights,
three steps to get ready ahead of time, and a list of trusted sites (ILRC red cards in 50+ languages, We Have Rights videos,
ImmigrationLawHelp.org, the Justice Department's free-lawyer list, the ICE locator and its Spanish guide, USAGov en español).
Each link says which languages it offers.

An immigration attorney (for example at Catholic Charities) should review it before the site goes public.
Check the links every few months.
Edit `detained.js` to change any wording. Consulate numbers should be confirmed by phone.
Venezuela has no confirmed working consulate in the United States, so that card points to a lawyer.

## The "Add a place or fix a listing" form and the contact email

The site's email, info@helping-neighbors.org, is only for updates to the list (new places and corrections). The site says everywhere it appears that messages are not answered and that people who need help should call 211. The email is info@helping-neighbors.org (`CONTACT_EMAIL` near the top of the script in `index.html`). It is shown in the page footer, on the form page, and in the box at the top of every printout and PDF.

People can send a new place or a correction to an existing listing. The form sends by itself through Web3Forms (the Access Key is already in `SUGGEST_FORM_KEY`), so no email app opens. Messages go to the inbox of the Web3Forms account that made the key; to change that inbox, change it in your Web3Forms account or make a new key and paste it in. If the key is ever removed, Send falls back to opening the person's email app, addressed to info@helping-neighbors.org.

The form emails each suggestion to you through Web3Forms, a free service for sites like this one that have no server
(up to 250 a month on the free plan). Your email address is never on the site. To turn it on:

1. Go to https://web3forms.com and choose Create Access Key. Type the email address that should get the suggestions.
2. Web3Forms emails you an Access Key (a long code).
3. Open `index.html`, find `const SUGGEST_FORM_KEY = "";` near the top of the script, and paste the key between the quotes.

The key is safe to have in public code: it can only send email to you. Until the key is added, the form opens the person's email app instead (see above).

## Privacy

There are no visitor counters or analytics on this site on purpose. Nothing a person types or taps is saved or sent anywhere,
except what someone chooses to send with the "Add a place or fix a listing" form, which goes only to info@helping-neighbors.org.
The only thing kept in the browser is the language and the voice on/off setting.

## Sharing

The Text and WhatsApp buttons on a listing send the name, address, hours, phone, a map link and a link that opens that exact listing.
The home page and the "If someone is detained" page each have Text and WhatsApp buttons that send a link to the page.
