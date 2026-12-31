// Tudo o que muda de um ano para o outro fica aqui.
const CONFIG = {
  ano: '2027',
  igreja: 'IEQ Mallet',
  instagram: '@ieqmallet',
  segundosPorFoto: 3,
  // Uma pose por símbolo, na mesma ordem do emblema:
  // cruz e pomba em cima, cálice e coroa embaixo.
  poses: [
    { simbolo: 'cruz',   texto: 'Braços abertos' },
    { simbolo: 'pomba',  texto: 'Mãos para o alto' },
    { simbolo: 'calice', texto: 'Mão no coração' },
    { simbolo: 'coroa',  texto: 'Aponta para o céu' },
  ],
  versiculos: [
    { ref: 'Hebreus 13:8',   linhas: ['Jesus Cristo é o', 'mesmo ontem, e hoje,', 'e eternamente'] },
    { ref: '1 Samuel 7:12',  linhas: ['Até aqui', 'nos ajudou', 'o Senhor'] },
    { ref: 'Salmos 65:11',   linhas: ['Coroas o ano', 'da tua', 'bondade'] },
  ],
};
