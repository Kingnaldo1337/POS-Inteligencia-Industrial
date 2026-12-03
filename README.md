# POS — Papelão Ondulado Seridó

Protótipo acadêmico de Sistema de Apoio à Decisão para PCP.

## Execução
Extraia o ZIP e abra `index.html` no navegador. Não requer instalação, servidor ou internet. A versão HTML única também funciona offline.

## Organização
- `index.html`: estrutura das três telas.
- `assets/css/base.css`: regras de layout e responsividade.
- `assets/css/style.css`: identidade visual POS e componentes.
- `assets/js/models.js`: geração determinística da base fictícia, importação, agregação, regressão sazonal e cálculo de compras.
- `assets/js/core.js`: estado e funções de formatação.
- `assets/js/ui.js`: navegação e indicadores.
- `assets/js/charts.js`: gráficos SVG.
- `assets/js/forecast.js`: previsões mensais e validação.
- `assets/js/daily.js`: previsões e validação diárias.
- `assets/js/planning.js`: simulação de abastecimento.
- `assets/js/exports.js`: exportação CSV.
- `assets/js/analytics.js`: análises anual, semanal e filtro de histórico recente.
- `assets/js/main.js`: eventos e inicialização.
- `data/consumo_diario.csv`: base fictícia com 3.621 dias (2017–2026).

## Dados e limites
A base é simulada; o símbolo e a paleta são uma proposta visual, não a marca oficial. O CSV de referência deve conter `data;consumo_t`, com datas ISO, consumo em toneladas e pelo menos 36 meses consecutivos completos. O único modelo disponível é a regressão sazonal, ajustada independentemente às frequências diária e mensal. O erro é avaliado internamente em blocos temporais de 90 dias e 12 meses, respectivamente. Os cenários não são intervalos de confiança; a simulação não substitui validação de pedidos, prazos e estoque.
