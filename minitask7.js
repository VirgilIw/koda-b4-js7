const score = {
  matematika: 90,
  bahasaInggris: 80,
  bahasaIndonesia: 95,
  ipa: 85,
};

const averageScore = ({ matematika, bahasaInggris, bahasaIndonesia, ipa }) => {
  const total = matematika + bahasaInggris + bahasaIndonesia + ipa;
  const rataRata = total / 4;
  const all = { total: total, rataRata: rataRata };
  return all;
};

console.log(averageScore(score));
