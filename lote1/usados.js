// Ja agendados/postados (conferido no mLabs em 15/12/2026). Para tirar mais um da pagina, some o codigo aqui.
// F54 a F68 (10 cards) sairam daqui porque estao na pagina do lote 2, com a arte corrigida.
const USADOS = ["F01", "F02", "F04", "F06", "F08", "F09", "F10", "F11", "F14", "F21", "F22", "F23", "F24", "F25", "F26", "F28", "F34", "F39", "F40", "F41", "F43", "F45", "F47", "F48", "F49", "F50", "F52", "F53", "F61", "F63", "F67", "F54", "F55", "F57", "F58", "F60", "F62", "F64", "F65", "F66", "F68", "L11", "F37", "L14", "L04", "F44", "L08", "F33", "L16", "L07", "L01", "L12", "L06", "L02", "L09", "F38", "L13", "L05", "L03", "L18"];
for (let n = CARDS.length - 1; n >= 0; n--) if (USADOS.includes(CARDS[n].id)) CARDS.splice(n, 1);
