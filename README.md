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
src/dados-exemplo.js       JSONs fixos usados pelos dois componentes acima
public/configuracao.html   página de configuração embutida pela Inven!RA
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
| Quiz, Registo de Eventos, Base de Dados    | Próximas fases (por agora os dados vêm de `src/dados-exemplo.js`) |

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
