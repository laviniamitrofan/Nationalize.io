console.log('[INIT] main.js incarcat');

const nameInput = document.getElementById('nameInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');

console.log('[INIT] Elemente DOM obtinute');

searchBtn.addEventListener('click', getCountry);
console.log('[INIT] Event listener atasat');

async function getCountry() {
  console.log('[START] getCountry()');

  const name = nameInput.value.trim();
  console.log('[INFO] Nume introdus:', name);

  if (!name) {
    console.warn('[WARN] Input gol');
    resultDiv.innerText = 'Introdu un nume.';
    return;
  }

  resultDiv.innerText = 'Se caută...';
  console.log('[INFO] Loading afisat');

  try {
    const url = `https://api.nationalize.io?name=${name}`;
    console.log('[REQUEST]', url);

    const response = await fetch(url);
    console.log('[RESPONSE] Status:', response.status);

    if (!response.ok) {
      throw new Error('HTTP error ' + response.status);
    }

    const data = await response.json();
    console.log('[DATA]', data);

    if (!data.country || data.country.length === 0) {
      console.warn('[WARN] Fara rezultate');
      resultDiv.innerText = 'Nu s-au gasit rezultate.';
      return;
    }

    const topCountry = data.country[0];
    console.log('[RESULT]', topCountry);

    resultDiv.innerText =
      `Țara: ${topCountry.country_id} | Probabilitate: ${(topCountry.probability * 100).toFixed(2)}%`;

    console.log('[SUCCESS] Rezultat afisat');
  } catch (error) {
    console.error('[ERROR]', error);
    resultDiv.innerText = 'Eroare la apelul API. Vezi consola.';
  } finally {
    console.log('[END] getCountry()');
  }
}
