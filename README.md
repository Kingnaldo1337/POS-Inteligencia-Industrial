# POS — Papelão Ondulado Seridó

Protótipo acadêmico de Sistema de Apoio à Decisão para PCP.

## Execução
O projeto carrega automaticamente a base real versionada em `data/POS_producao_real_diaria.csv`. Use o GitHub Pages ou execute `python -m http.server 8000` na raiz e abra http://localhost:8000. Se abrir diretamente o HTML e o navegador bloquear o fetch local, use o seletor de CSV.

## Organização
- `index.html`: visão geral, previsão, simulação de compras, apresentação e instruções de uso, equipe e contato; sem tabelas na interface.
- `assets/css/`: identidade visual e componentes responsivos.
- `assets/js/models.js`: importação, agregação, regressão sazonal, validação e compras.
- `assets/js/weekly.js`: previsão semanal, métricas e margem de erro.
- `assets/js/forecast.js`: previsão mensal e margem de erro.
- `assets/js/charts.js`: gráficos SVG.
- `assets/js/planning.js`: simulação mensal de abastecimento e gráfico comparativo de consumo e compras.
- `assets/js/exports.js`, `core.js`, `ui.js`, `analytics.js`, `main.js`: exportação, estado, navegação e inicialização.

## Dados e metodologia
O CSV real tem 407 registros, de 01/04/2025 a 30/11/2026, com cabeçalho `data;producao_t`. O peso bruto produzido é uma aproximação de necessidade de material, não consumo efetivo de bobinas. O repositório é público; o arquivo foi incluído mediante solicitação. A base demonstrativa não é usada.

As somas mensais e semanais consideram apenas registros existentes. Semanas de segunda a domingo; semanas cortadas pelas bordas do recorte são excluídas do histórico semanal, e semanas sem registro são nulas. A primeira previsão semanal pode corresponder à semana parcialmente observada no final da base. A regressão mensal usa tendência e indicadores de mês; a semanal usa tendência e termos seno/cosseno de período anual. Os dois modelos são ajustados independentemente. Os últimos períodos são reservados para teste temporal (até 12 meses/semanas). MAE é o erro absoluto médio fora do treino; a faixa previsão ± MAE é ilustrativa, não um intervalo de confiança nem uma garantia de precisão. O RMSE também é mostrado.

A simulação mensal de compras é ilustrativa e não substitui validação de pedidos, prazos, estoque, lotes e capacidade. Exportações CSV permanecem disponíveis, apesar da remoção das tabelas da interface.

## Guia de uso e equipe
As abas **Sobre a ferramenta** e **Equipe e contato** apresentam o objetivo, metodologia, instruções de utilização e os contatos dos desenvolvedores. Os retratos estão em `assets/img/` e os links de contato abrem o aplicativo de e-mail. A navegação é adaptada a telas pequenas e inclui indicação acessível da página ativa.
