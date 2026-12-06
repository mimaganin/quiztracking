# QuizTracking — Activity Provider para a Inven!RA

Activity Provider desenvolvido para a UC de Arquitetura e Padrões de Software (Mestrado, UAb).
O QuizTracking é uma atividade de quiz que, além das respostas, regista o comportamento do aluno
(trocas de opção, saídas do ecrã, tempos, etc.) e disponibiliza esses dados como analytics à Inven!RA.

**Fase atual:** os 5 serviços pedidos pela Inven!RA respondem com **dados de exemplo fixos**.
Ainda não existe base de dados nem lógica real do quiz.

## Estrutura

```
server.js                  arranque do Express e montagem das rotas
src/integracao-invenra.js  rotas dos 5 serviços da Inven!RA (porto pInvenRA)
src/gestao-atividades.js   componente "Gestão de Atividades" (interface IAtividades)
src/calculo-analytics.js   componente "Cálculo de Analytics" (interface ICalculo)
src/dados-exemplo.js       JSONs fixos de analytics (usados pelo Cálculo de Analytics)
src/configuracao/          padrão Builder da configuração da atividade (ver abaixo)
  campos.js                  definição única dos 6 campos
  diretor.js                 DiretorConfiguracao: percorre os campos e chama o construtor
  construtor-formulario.js   ConcreteBuilder -> página HTML (config_url)
  construtor-parametros.js   ConcreteBuilder -> lista [{name, type}] (json_params_url)
registo-atividade.json     registo do Activity Provider com os 5 URLs
```

## Correspondência com o diagrama de componentes

| Diagrama (componente / interface)          | Código |
|--------------------------------------------|--------|
| Integração Inven!RA / porto pInvenRA       | `src/integracao-invenra.js` (rotas) |
| config_url                                 | `GET /configuracao.html` → `gestaoAtividades.formulario()` |
| json_params_url                            | `GET /json-params` → `gestaoAtividades.listaParametros()` |
| IDeploy · GET + POST user_url              | `GET /deploy` (devolve `/quiztracking/deploy/<activityID>`); o POST fica para a próxima fase |
| analytics_list_url                         | `GET /lista-analytics` → `calculoAnalytics.listaAnalytics()` |
| analytics_url                              | `POST /analytics` → `calculoAnalytics.calcular()` |
| Gestão de Atividades / IAtividades         | `src/gestao-atividades.js` (`formulario`, `listaParametros`, `criarAcesso`) |
| Cálculo de Analytics / ICalculo            | `src/calculo-analytics.js` (`listaAnalytics`, `calcular`) |
| Quiz, Registo de Eventos, Base de Dados    | Próximas fases (por agora os analytics vêm de `src/dados-exemplo.js`) |

## Padrão de criação: Builder (GoF)

**Problema.** Os 6 campos de configuração (`titulo`, `instrucoes`, `questoes`, `tempo_limite_min`,
`ordem_aleatoria`, `permitir_voltar_atras`) existiam em dois sítios: no HTML estático do formulário
e na lista de parâmetros do `json_params_url`. A Inven!RA lê os valores do formulário pelos atributos
`name` usando os nomes dessa lista, por isso as duas representações têm de coincidir. Com a duplicação,
bastava mudar um campo num só sítio para a configuração deixar de funcionar.

**Solução.** O padrão Builder separa *o processo de construção* (que campos existem e por que ordem)
*da representação* do resultado. O mesmo processo produz duas representações diferentes:

| Papel no GoF      | Ficheiro                                       | Responsabilidade |
|-------------------|------------------------------------------------|------------------|
| (dados de entrada)| `src/configuracao/campos.js`                   | Lista única dos campos: `name`, `type`, rótulo, ajuda e atributos extra |
| Builder           | (interface implícita)                          | Qualquer objeto com `adicionarCampo(campo)` e `obterResultado()` |
| Director          | `src/configuracao/diretor.js`                  | `DiretorConfiguracao.construir(construtor)`: percorre os campos por ordem e chama `adicionarCampo`; não devolve o produto |
| ConcreteBuilder   | `src/configuracao/construtor-formulario.js`    | Gera o HTML: `text/plain` → `input`/`textarea`, `integer` → `number`, `boolean` → `checkbox` |
| ConcreteBuilder   | `src/configuracao/construtor-parametros.js`    | Gera `[{ name, type }]` |
| Client            | `src/gestao-atividades.js`                     | `formulario()` e `listaParametros()` criam o construtor e o diretor, pedem ao diretor para construir e obtêm o produto com `construtor.obterResultado()` |

```js
function formulario() {
  const construtor = new ConstrutorFormulario();
  const diretor = new DiretorConfiguracao();
  diretor.construir(construtor);
  return construtor.obterResultado();  // -> página HTML (config_url)
}
```

**Consequências.**
- Os nomes dos campos estão num só sítio: o formulário e a lista de parâmetros nunca ficam dessincronizados.
- Acrescentar um campo = acrescentar um objeto em `campos.js`.
- Acrescentar uma nova representação (ex.: valores por omissão para o Provide activity) = criar um novo
  construtor com `adicionarCampo` e `obterResultado`, sem mexer no diretor nem nos campos.
- O `config_url` deixou de ser um ficheiro estático: a página é gerada a cada pedido
  (o resultado é igual ao HTML que existia antes).

## Correr localmente

Requisitos: Node.js 18 ou superior.

```bash
npm install
npm start
```

O serviço fica disponível em `http://localhost:3000` (ou na porta definida em `PORT`).

## Endpoints

| # | Serviço Inven!RA      | Método | URL                                          | Resposta |
|---|-----------------------|--------|----------------------------------------------|----------|
| 1 | `config_url`          | GET    | `/quiztracking/configuracao.html`            | Página HTML com os campos de configuração |
| 2 | `json_params_url`     | GET    | `/quiztracking/json-params`                  | Lista de parâmetros (JSON) |
| 3 | `user_url`            | GET    | `/quiztracking/deploy?activityID=<id>`       | URL em texto simples: `https://<host>/quiztracking/deploy/<activityID>` (400 em JSON se faltar `activityID`) |
| 4 | `analytics_list_url`  | GET    | `/quiztracking/lista-analytics`              | Lista de analytics quantitativos e qualitativos |
| 5 | `analytics_url`       | POST   | `/quiztracking/analytics`                    | Analytics de 2 alunos de exemplo (400 se faltar `activityID`) |

Extra: `GET /quiztracking/percurso/:activityID/:stdID` devolve uma página simples (destino do analytic `percurso_detalhado`).

### Formato do parâmetro `questoes`

```json
[{"id":"q1","categoria":"acoplamento","enunciado":"Qual das opções reduz o acoplamento entre módulos?","opcoes":["Herança profunda","Interfaces","Variáveis globais","Chamadas encadeadas"],"correta":1}]
```

`correta` é o índice (a começar em 0) da opção certa.

## Testar com curl

```bash
# Serviço ativo
curl http://localhost:3000/

# 1. Página de configuração
curl http://localhost:3000/quiztracking/configuracao.html

# 2. Parâmetros
curl http://localhost:3000/quiztracking/json-params

# 3. Deploy (com e sem activityID)
curl "http://localhost:3000/quiztracking/deploy?activityID=abc123"
curl -i http://localhost:3000/quiztracking/deploy

# 4. Lista de analytics
curl http://localhost:3000/quiztracking/lista-analytics

# 5. Analytics (com e sem activityID)
curl -X POST http://localhost:3000/quiztracking/analytics -H "Content-Type: application/json" -d '{"activityID":"abc123"}'
curl -i -X POST http://localhost:3000/quiztracking/analytics -H "Content-Type: application/json" -d '{}'
```

> No PowerShell use `curl.exe` em vez de `curl`.

## Registo na Inven!RA

O ficheiro `registo-atividade.json` contém os URLs dos serviços, já com o domínio público.

## Publicação

O serviço está publicado no Render (plano Free): https://quiztracking.onrender.com/
