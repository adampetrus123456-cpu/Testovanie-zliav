# Testovanie-zliav

Jednoduchý JavaScript skript (`zlavy.js`), ktorý pomáha overiť reálnu výšku zliav na e-shopoch priamo v prehliadači. Z označeného textu na stránke vytiahne ceny, vypočíta rozdiel v eurách aj percentách a porovná ho s deklarovanou zľavou (napríklad zo štítku alebo zadanou ručne).

## Čo skript dokáže

* Načíta ceny z aktuálne označeného textu na webovej stránke (podporuje bodky aj čiarky ako oddeľovače a medzery v tisíckach).
* Automaticky rozpozná percentá zľavy, ak sa nachádzajú v označenom texte, alebo ich dovolí doplniť cez dialógové okno.
* Vypočíta absolútny aj percentuálny rozdiel medzi najvyššou cenou a cenou na e-shope (a prípadne aj treťou nájdenou cenou).
* Porovná zadanú zľavu s reálnym poklesom ceny a zobrazí prehľadné zhrnutie v upozornení (`alert`).

## Krátky návod na spustenie

1. Otvorte stránku e-shopu v prehliadači a **myšou označte text**, v ktorom sa nachádzajú ceny (prípadne aj percento zľavy).
2. Otvorte **Developer Tools / Konzolu** prehliadača:
   * **Chrome / Edge / Brave:** `Ctrl + Shift + J` (Windows/Linux) alebo `Cmd + Option + J` (macOS).
   * **Firefox:** `Ctrl + Shift + K` (Windows/Linux) alebo `Cmd + Option + K` (macOS).
3. Skopírujte obsah súboru `zlavy.js`, vložte ho do konzoly a stlačte **Enter**.
4. Ak sa zobrazí výzva na zadanie `%` zľavy, potvrďte predvyplnenú hodnotu, dopíšte vlastnú alebo pole nechajte prázdne a potvrďte.
5. Výsledok overenia sa zobrazí v vyskakovacom okne.

> **Poznámka:** Skript spracúva len text, ktorý si na stránke označíte. Ak sa percento zľavy nachádza iba v obrázku alebo badge elemente a nedá sa označiť myšou, jednoducho ho zadajte do výzvy (`prompt`).# Testovanie-zliav
