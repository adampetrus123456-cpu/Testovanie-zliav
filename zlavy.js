(function () {
  const s = window.getSelection().toString().trim();

  if (!s) {
    alert(
      "⚠️ Najprv označ myšou oblasť na stránke s cenami (aj keď percento zľavy sa nedalo označiť)."
    );
    return;
  }

  // Nájde percentá v označenom texte a odstráni ich, aby sa neplietli so sumami
  const pMatches = [...s.matchAll(/(-?\d+(?:[.,]\d+)?)\s*%/g)].map((m) =>
    parseFloat(m[1].replace(",", "."))
  );
  const cleanText = s.replace(/-?\d+(?:[.,]\d+)?\s*%/g, " ");

  const numMatches = cleanText.match(
    /\d{1,3}(?:[\s\u00A0.]\d{3})*(?:,\d+|\.\d{1,2})?|\d+(?:[.,]\d+)?/g
  );

  if (!numMatches) {
    alert("❌ V označenom texte sa nenašli žiadne ceny.");
    return;
  }

  function parsePrice(raw) {
    let t = raw.replace(/[\s\u00A0]/g, "");

    if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(t)) {
      // Formát napr. 1.299,90 -> 1299.90
      t = t.replace(/\./g, "").replace(",", ".");
    } else if (/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(t)) {
      // Formát napr. 1,299.90 -> 1299.90
      t = t.replace(/,/g, "");
    } else {
      t = t.replace(",", ".");
    }

    return parseFloat(t);
  }

  const prices = numMatches
    .map(parsePrice)
    .filter((n) => !isNaN(n) && n > 0 && n < 1000000);

  const uniquePrices = [...new Set(prices)].sort((a, b) => b - a);

  if (uniquePrices.length < 2) {
    alert("❌ Nenašli sa aspoň dve rôzne ceny.\nOznačený text: " + s);
    return;
  }

  const defaultPct = pMatches.length > 0 ? String(Math.abs(pMatches[0])) : "";
  const userInput = prompt(
    "Zadaj % zľavy (ak bolo pri obrázku a nedalo sa označiť, nechaj prázdne):",
    defaultPct
  );

  let claimed = null;
  if (userInput !== null && userInput.trim() !== "") {
    const parsed = parseFloat(
      userInput.replace("%", "").replace(",", ".").trim()
    );
    if (!isNaN(parsed) && parsed > 0 && parsed < 100) {
      claimed = parsed;
    } else {
      alert(
        "⚠️ Zadané percento nie je platné číslo, pokračujem bez porovnania s deklarovanou zľavou."
      );
    }
  }

  const topPrice = uniquePrices[0];
  const midPrice = uniquePrices[1];
  const lowPrice = uniquePrices.length >= 3 ? uniquePrices[2] : null;

  let msg = "📊 VÝSLEDOK OVERENIA ZĽAVY\n";
  msg += "────────────────────────\n";
  msg += `🏷️ Najvyššia / odporúčaná cena: ${topPrice.toFixed(2)} €\n`;
  msg += `💸 Cena na e-shope: ${midPrice.toFixed(2)} €\n`;

  const d1 = topPrice - midPrice;
  const p1 = (d1 / topPrice) * 100;
  msg += `📉 Zľava (najvyššia → e-shop): -${d1.toFixed(2)} € (-${p1.toFixed(2)} %)\n`;

  if (lowPrice !== null) {
    const dFromTop = topPrice - lowPrice;
    const pFromTop = (dFromTop / topPrice) * 100;
    const dFromMid = midPrice - lowPrice;
    const pFromMid = (dFromMid / midPrice) * 100;

    msg += "────────────────────────\n";
    msg += `🎟️ Ďalšia cena v texte: ${lowPrice.toFixed(2)} €\n`;
    msg += `🔥 Rozdiel (od najvyššej): -${dFromTop.toFixed(2)} € (-${pFromTop.toFixed(2)} %)\n`;
    msg += `➕ Rozdiel (z ceny na webe): -${dFromMid.toFixed(2)} € (-${pFromMid.toFixed(2)} %)\n`;
  }

  if (claimed !== null) {
    const expectedFromTop = topPrice * (1 - claimed / 100);
    const expectedFromMid = midPrice * (1 - claimed / 100);
    const diffTop = Math.abs(p1 - claimed);

    msg += "────────────────────────\n";
    msg += `📢 Zadaná zľava e-shopu: ${claimed} %\n`;
    msg += `🧮 Pri ${claimed} % z ${topPrice.toFixed(2)} € by to bolo: ${expectedFromTop.toFixed(2)} €\n`;

    if (lowPrice !== null) {
      const diffFromTop = Math.abs(lowPrice - expectedFromTop);
      msg += `🧮 Pri ${claimed} % z ${midPrice.toFixed(2)} € by to bolo: ${expectedFromMid.toFixed(2)} €\n`;

      if (diffFromTop <= 1.5) {
        msg += `✅ Cena ${lowPrice.toFixed(2)} € sedí na ${claimed} % z ${topPrice.toFixed(2)} €!\n`;
      }
    }

    if (diffTop <= 1.5) {
      msg += `✅ Zľava ${claimed} % sedí na pokles z ${topPrice.toFixed(2)} € na ${midPrice.toFixed(2)} € (odchýlka ${diffTop.toFixed(2)} %).`;
    } else {
      msg += `🚨 Uvedené ${claimed} % nesedí na reálny pokles ${p1.toFixed(2)} % (rozdiel ${diffTop.toFixed(2)} %).`;
    }
  }

  alert(msg);
})();