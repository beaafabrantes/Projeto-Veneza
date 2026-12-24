// Valores do contador. O valor de 2020 é provisório.
const centimetros2020 = 8;
const subidaProjetadaAte2050 = 16;

// As alturas visuais são provisórias e usam unidades da cena A-Frame.
export const etapas = [
  {
    titulo: '1993 · Referência',
    altura: -0.05,
    centimetros: 0
  },
  {
    titulo: '2020 · Nível ilustrativo',
    altura: 0.35,
    centimetros: centimetros2020,
    duracao: 40000
  },
  {
    titulo: '2050 · Projeção face a 2020',
    altura: 1.10,
    centimetros: centimetros2020 + subidaProjetadaAte2050,
    duracao: 30000
  },
  {
    titulo: 'Futuro hipotético',
    altura: 1.60,
    centimetros: null,
    duracao: 20000
  }
];
