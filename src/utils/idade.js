export function formatarData(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 8);
  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

export function obterResultado(nome, dataNascimento) {
  const nomeLimpo = nome.trim();
  const partes = dataNascimento.split('/');

  if (!nomeLimpo || partes.length !== 3 || partes.some((parte) => !parte)) {
    return { erro: 'Informe seu nome e a data no formato DD/MM/AAAA.' };
  }

  const [dia, mes, ano] = partes.map(Number);
  const nascimento = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const dataInvalida = nascimento.getFullYear() !== ano || nascimento.getMonth() !== mes - 1 ||
    nascimento.getDate() !== dia || ano < 1900 || nascimento > hoje;

  if (dataInvalida) return { erro: 'Digite uma data de nascimento válida e que não seja futura.' };

  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const aniversarioAindaNaoChegou = hoje.getMonth() < nascimento.getMonth() ||
    (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());
  if (aniversarioAindaNaoChegou) idade -= 1;

  const classificacao = idade <= 19 ? 'Jovem' : idade <= 59 ? 'Adulto' : 'Idoso';
  const cor = idade <= 19 ? '#2E7D32' : idade <= 59 ? '#1565C0' : '#7B1FA2';
  return { nome: nomeLimpo, idade, classificacao, cor };
}
