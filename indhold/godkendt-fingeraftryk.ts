// Fingeraftryk af de punkter, lægen har godkendt (se lib/fingeraftryk.ts og lib/fingeraftryk.test.ts).
// Kun lægen godkender. Ændres et godkendt punkt, fejler npm run check, indtil punktet sættes til UDKAST
// eller lægen godkender den nye ordlyd – så opdateres linjen her med den nye dato og det nye aftryk.
export const GODKENDT_AFTRYK: Record<string, { dato: string; aftryk: string }> = {
  "skulder/flag-luksation": { dato: "2026-11-15", aftryk: "325c8ae3" },
  "skulder/flag-fraktur": { dato: "2026-11-15", aftryk: "98def684" },
  "skulder/flag-traumatisk-cuff": { dato: "2026-11-15", aftryk: "0ef60dfe" },
  "skulder/flag-cuff-efter-luksation": { dato: "2026-11-15", aftryk: "54328927" },
  "skulder/flag-faldgruber": { dato: "2026-11-15", aftryk: "78ce2caa" },
  "albue/flag-fraktur-luksation": { dato: "2026-11-15", aftryk: "9f3c5a9e" },
  "albue/flag-neurovaskulaer": { dato: "2026-11-15", aftryk: "ad6259ae" },
  "albue/flag-muskelsene": { dato: "2026-11-15", aftryk: "08e53a6a" },
  "albue/flag-faldgruber": { dato: "2026-11-15", aftryk: "23f80d2e" },
  "ryg/flag-cauda": { dato: "2026-11-15", aftryk: "6e908e4b" },
  "ryg/flag-malignitet": { dato: "2026-11-15", aftryk: "c7b013cd" },
  "ryg/flag-infektion": { dato: "2026-11-15", aftryk: "8e25f66b" },
  "ryg/flag-fraktur": { dato: "2026-11-15", aftryk: "760843fc" },
  "ryg/flag-udbredte-udfald": { dato: "2026-11-15", aftryk: "56dcd225" },
  "ryg/flag-inflammatorisk": { dato: "2026-11-15", aftryk: "9b83617b" },
  "ryg/flag-indre-organer": { dato: "2026-11-15", aftryk: "6f384041" },
  "ryg/flag-oevrige-alarm": { dato: "2026-11-15", aftryk: "f021bd4c" },
  "knae/flag-bakteriel-artrit": { dato: "2026-11-15", aftryk: "4608e482" },
  "knae/flag-fraktur": { dato: "2026-11-16", aftryk: "ddddefcc" },
  "knae/flag-akut-ligamentskade": { dato: "2026-11-15", aftryk: "db53ec8e" },
  "knae/flag-straekkeapparat": { dato: "2026-11-15", aftryk: "565e1526" },
  "knae/flag-patellaluksation": { dato: "2026-11-15", aftryk: "ef725aef" },
  "knae/flag-stor-akut-skade": { dato: "2026-11-15", aftryk: "acf5e308" },
  "knae/flag-septisk-bursit": { dato: "2026-11-15", aftryk: "fe5d7618" },
  "knae/flag-laeg-haevelse": { dato: "2026-11-15", aftryk: "dfa3befb" },
  "ankel/flag-akilles": { dato: "2026-11-15", aftryk: "844f31bf" },
  "ankel/flag-syndesmose": { dato: "2026-11-15", aftryk: "9dd0e88b" },
  "ankel/flag-neuropati": { dato: "2026-11-15", aftryk: "15ce4786" },
  "ankel/flag-stressfraktur": { dato: "2026-11-15", aftryk: "ff3915a8" },
  // Godkendt af lægen enkeltvis 2026-11-16 (besked, der nævner hvert flag):
  "skulder/flag-septisk": { dato: "2026-11-16", aftryk: "81d17e9b" },
  "knae/flag-boern": { dato: "2026-11-16", aftryk: "da23b847" },
  "knae/flag-aflaast-knae": { dato: "2026-11-16", aftryk: "bda2a64d" },
  "albue/flag-septisk": { dato: "2026-11-16", aftryk: "9ee870e8" },
  "albue/flag-septisk-bursit": { dato: "2026-11-16", aftryk: "832a618f" },
  // Godkendt igen af lægen 2026-12-14 (beslutningskort, der nævner de tre flag) efter sammenlægning af felter:
  "ankel/flag-straks": { dato: "2026-12-14", aftryk: "312453c8" },
  "ankel/flag-fraktur": { dato: "2026-12-14", aftryk: "ceded0c3" },
  "ankel/flag-artrit": { dato: "2026-12-14", aftryk: "1e86a39f" }
};
