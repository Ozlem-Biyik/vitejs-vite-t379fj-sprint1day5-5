function totalArea(dikdörtgenler) {
  let total = 0;
  for (let dikdörtgen of dikdörtgenler) {
    const [yükseklik, genişlik] = dikdörtgen;
    total += yükseklik * genişlik;
  }
  return total;
}

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = totalArea;
