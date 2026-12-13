/* Rebuilds the whole-list PDFs (help-list-en.pdf and lista-de-ayuda-es.pdf) from data.js and detained.js.
   They use the same table as the site's "Print this list" and "Choose what to print" buttons,
   so the PDFs and the printouts always match. Run this after you change the list.

   You need Node.js and Playwright on your computer, one time:
       npm install playwright
       npx playwright install chromium
   Then, in this folder:
       node build-pdfs.js
*/
const path = require("path");
const { chromium } = require("playwright");

const UPDATED = { en: "List reviewed December 2026", es: "Lista revisada en diciembre de 2026" };
const FOOT = {
  en: "Helping Neighbors Norman · Community Resource List · " + UPDATED.en,
  es: "Vecinos que Ayudan · Lista de recursos de la comunidad · " + UPDATED.es
};
const PAGE = { en: "Page", es: "Página" }, OF = { en: "of", es: "de" };
const OUT = { en: "help-list-en.pdf", es: "lista-de-ayuda-es.pdf" };

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  for (const lang of ["en", "es"]) {
    const page = await browser.newPage();
    await page.goto("file://" + path.join(__dirname, "index.html") + "?lang=" + lang + "#/", { waitUntil: "load" });
    await page.evaluate(l => window.HNN_preparePrintDoc(l), lang);
    await page.emulateMedia({ media: "print" });
    await page.pdf({
      path: path.join(__dirname, OUT[lang]),
      format: "Letter", landscape: true, printBackground: true,
      margin: { top: "0.5in", bottom: "0.6in", left: "0.5in", right: "0.5in" },
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-family:Arial,sans-serif;font-size:7.5px;width:100%;padding:0 0.5in;display:flex;justify-content:space-between">
        <span>${FOOT[lang]}</span><span>${PAGE[lang]} <span class="pageNumber"></span> ${OF[lang]} <span class="totalPages"></span></span></div>`
    });
    console.log("Made " + OUT[lang]);
    await page.close();
  }
  await browser.close();
})();
