let paisesPesquisados = []; // Array para guardar todos os países pesquisados

async function buscarPais() {
  const nomePais = document.getElementById('paisInput').value.trim();
  const resultadoDiv = document.getElementById('resultado');
  resultadoDiv.innerHTML = '';

  if (!nomePais) {
    resultadoDiv.innerHTML = '<p>Por favor, digite o nome de um país.</p>';
    return;
  }

  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${nomePais}`);
    if (!response.ok) {
      throw new Error('País não encontrado');
    }

    const data = await response.json();
    const pais = data[0];

    // Verificar se país já está no array (pela cca2)
    if (!paisesPesquisados.some(p => p.cca2 === pais.cca2)) {
      paisesPesquisados.push(pais);
    }

    const codigo = pais.cca2 || 'N/A';
    const capital = pais.capital ? pais.capital[0] : 'N/A';
    const continente = pais.continents ? pais.continents[0] : 'N/A';
    const populacao = pais.population.toLocaleString('pt-BR');
    const area = pais.area.toLocaleString('pt-BR') + ' km²';
    const moeda = pais.currencies ? Object.values(pais.currencies)[0].name : 'N/A';
    const bandeira = pais.flags?.png || '';

    resultadoDiv.innerHTML = `
      <p><span class="label">Código (2 letras):</span> ${codigo}</p>
      <p><span class="label">Capital:</span> ${capital}</p>
      <p><span class="label">Continente:</span> ${continente}</p>
      <p><span class="label">População:</span> ${populacao}</p>
      <p><span class="label">Área:</span> ${area}</p>
      <p><span class="label">Moeda:</span> ${moeda}</p>
      <p><span class="label">Bandeira:</span></p>
      <img src="${bandeira}" alt="Bandeira de ${nomePais}">
      <br />
      <button id="btnSalvarTodosJSON">Salvar Todos JSON</button>
    `;

    document.getElementById('btnSalvarTodosJSON').addEventListener('click', salvarTodosJSON);

  } catch (erro) {
    resultadoDiv.innerHTML = `<p>Erro: ${erro.message}</p>`;
  }
}

function salvarTodosJSON() {
  if (paisesPesquisados.length === 0) {
    alert('Nenhum país pesquisado para salvar.');
    return;
  }

  // Preparar array com dados essenciais para salvar
  const dadosParaSalvar = paisesPesquisados.map(pais => ({
    nome: pais.name?.common || 'Desconhecido',
    codigo: pais.cca2 || 'N/A',
    capital: pais.capital ? pais.capital[0] : 'N/A',
    continente: pais.continents ? pais.continents[0] : 'N/A',
    populacao: pais.population,
    area: pais.area,
    moeda: pais.currencies ? Object.values(pais.currencies)[0].name : 'N/A',
    bandeira: pais.flags?.png || ''
  }));

  const jsonString = JSON.stringify(dadosParaSalvar, null, 2);

  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `paises_pesquisados.json`;
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
