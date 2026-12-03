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

## Base de produção real (uso local)
Na interface, selecione um CSV privado com cabeçalho `data;producao_t`, datas ISO e peso bruto produzido em toneladas. São aceitos pelo menos 18 meses consecutivos com algum registro em cada mês, incluindo os limites do recorte. Dias ausentes ficam nulos, não são imputados como zero. A regressão diária usa apenas valores observados e estima o peso em dias com registro; a mensal usa somas parciais de pesos registrados, não consumo efetivo de bobinas. A validação mensal adapta o horizonte ao tamanho da série. A simulação de compras é apenas ilustrativa com essa aproximação. O CSV fica no navegador e não é incluído no repositório público. A base padrão permanece simulada.
