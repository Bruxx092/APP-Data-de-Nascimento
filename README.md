# Calculadora de Idade - Atividade Prática 

Este aplicativo foi desenvolvido como uma atividade prática da disciplina desenvolvimento mobile II. O projeto utiliza React Native e apresenta uma tela para inserir o nome completo e a data de nascimento de uma pessoa, calcular sua idade e exibir sua classificação etária.

## Funcionalidades

- Calcula a idade considerando se o aniversário já ocorreu no ano atual.
- Classifica o usuário como Jovem, Adulto ou Idoso.
- Exibe o resultado com o nome informado, a idade calculada e a classificação.
- Permite limpar todos os dados preenchidos para realizar um novo cálculo.

## Validações dos campos

- **Nome completo:** aceita somente letras, letras acentuadas, espaços, hífen e apóstrofo. Números e outros símbolos são removidos automaticamente.
- **Data de nascimento:** usa teclado numérico e aceita somente números, inserindo automaticamente as barras no formato `DD/MM/AAAA`.
- **Verificação da data:** o aplicativo impede o cálculo caso a data esteja incompleta, não exista (por exemplo, `31/02/2026`) ou seja uma data futura. A mensagem de erro é exibida abaixo dos campos até que o usuário corrija a informação.

## Como usar no Snack Expo

1. Acesse [snack.expo.dev](https://snack.expo.dev).
2. Crie um projeto em branco.
3. No Snack, crie as pastas e arquivos de `src` com a mesma estrutura deste projeto e copie o conteúdo correspondente. O `App.js` já importa a tela principal automaticamente.
4. Salve o projeto e envie o link pelo Teams.

## Regras de classificação

- Jovem: até 19 anos.
- Adulto: de 20 a 59 anos.
- Idoso: 60 anos ou mais.
