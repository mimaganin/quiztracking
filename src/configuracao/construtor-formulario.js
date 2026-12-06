// Padrão Builder (GoF) - "ConcreteBuilder" do formulário.
// Produto: a página HTML de configuração (config_url).
// O atributo "name" de cada campo é o que a Inven!RA usa para ler os valores.
const Construtor = require('./construtor');

const inicioPagina = `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>QuizTracking - Configuração</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 16px; color: #222; }
    .campo { margin-bottom: 16px; }
    label { display: block; font-weight: bold; margin-bottom: 4px; }
    input[type="text"], input[type="number"], textarea { width: 100%; max-width: 640px; padding: 6px; box-sizing: border-box; }
    textarea { min-height: 80px; font-family: inherit; }
    .ajuda { font-size: 0.85em; color: #666; margin-top: 2px; }
    .checkbox label { display: inline; font-weight: bold; }
  </style>
</head>
<body>
  <!-- Sem botão Guardar: é a Inven!RA que lê os valores pelos atributos "name" -->
  <h2>QuizTracking - Configuração da atividade</h2>
`;

const fimPagina = `</body>
</html>
`;

class ConstrutorFormulario extends Construtor {
  reiniciar() {
    this.blocos = [];
  }

  // text/plain -> <input type="text"> ou <textarea> (se for multilinha)
  adicionarTexto(campo) {
    const atributos = `id="${campo.name}" name="${campo.name}"${extras(campo)}`;
    const controlo = campo.multilinha
      ? `<textarea ${atributos}></textarea>`
      : `<input type="text" ${atributos}>`;

    this.blocos.push(blocoNormal(campo, controlo));
  }

  // integer -> <input type="number">
  adicionarInteiro(campo) {
    const controlo = `<input type="number" id="${campo.name}" name="${campo.name}"${extras(campo)}>`;
    this.blocos.push(blocoNormal(campo, controlo));
  }

  // boolean -> <input type="checkbox"> (a caixa aparece antes do rótulo)
  adicionarBooleano(campo) {
    this.blocos.push(`
  <div class="campo checkbox">
    <input type="checkbox" id="${campo.name}" name="${campo.name}"${extras(campo)}>
    <label for="${campo.name}">${escaparTexto(campo.rotulo)}</label>
    <div class="ajuda">${escaparTexto(campo.ajuda)}</div>
  </div>
`);
  }

  obterResultado() {
    return inicioPagina + this.blocos.join('') + fimPagina;
  }
}

// Rótulo, controlo e texto de ajuda (campos de texto e números)
function blocoNormal(campo, controlo) {
  return `
  <div class="campo">
    <label for="${campo.name}">${escaparTexto(campo.rotulo)}</label>
    ${controlo}
    <div class="ajuda">${escaparTexto(campo.ajuda)}</div>
  </div>
`;
}

// Converte campo.extras em atributos HTML: { min: 0 } -> ' min="0"'
// Se o valor tiver aspas (ex.: exemplo em JSON), usa plicas à volta.
function extras(campo) {
  let texto = '';
  for (const [nome, valor] of Object.entries(campo.extras || {})) {
    const v = String(valor).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    texto += v.includes('"')
      ? ` ${nome}='${v.replace(/'/g, '&#39;')}'`
      : ` ${nome}="${v}"`;
  }
  return texto;
}

// Evita que o texto seja interpretado como HTML
function escaparTexto(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

module.exports = ConstrutorFormulario;
