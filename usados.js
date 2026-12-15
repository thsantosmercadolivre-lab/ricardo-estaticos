// Ja agendados/postados (conferido no mLabs em 15/12/2026). Para tirar mais um da pagina, some o codigo aqui.
const USADOS = ["F45", "F47", "F48", "F49", "F50", "F52", "F53", "F61", "F63", "F67"];
for (let n = CARDS.length - 1; n >= 0; n--) if (USADOS.includes(CARDS[n].id)) CARDS.splice(n, 1);
