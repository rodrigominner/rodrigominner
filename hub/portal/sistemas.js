/*
 * Catálogo do portal. Este é o único arquivo a editar para incluir ou ativar um sistema.
 *
 *   destaques: botões grandes no topo (de 1 a 3).
 *     nome, descricao, url
 *     Sem url, o botão aparece como "Endereço ainda não cadastrado" e não é clicável.
 *
 *   grupos: lista da parte de baixo.
 *     nome, descricao       exibidos como "em planejamento"
 *     url                   ao preencher, o item vira link em "Disponíveis"
 *
 * Aceita apenas endereços https:// ou caminhos iniciados por "/".
 */
window.PORTAL = {
  administrativo: {
    destaques: [
      {
        nome: "NAVCON",
        descricao: "Gestão de contratos, pagamentos e execução orçamentária",
        url: "https://gestao.navbrasil.gov.br/navcon"
      },
      {
        nome: "Fundo Fixo",
        descricao: "Controle do fundo fixo de caixa",
        url: "https://gestao.navbrasil.gov.br/fundofixo"
      }
    ],
    grupos: [
      {
        nome: "Gestão",
        itens: [
          { nome: "Plano de contratações", descricao: "Planejamento anual das contratações" },
          { nome: "Riscos", descricao: "Registro e tratamento de riscos" },
          { nome: "Projetos", descricao: "Cronogramas, tarefas e entregas" },
          { nome: "Viagens", descricao: "Solicitações e prestação de contas" },
          { nome: "Patrimônio", descricao: "Controle de bens" },
          { nome: "Estratégia", descricao: "Objetivos e iniciativas estratégicas" },
          { nome: "Orçamento", descricao: "Planejamento e acompanhamento orçamentário" },
          { nome: "Almoxarifado", descricao: "Estoque e materiais de consumo" },
          { nome: "Frota", descricao: "Veículos e uso da frota" },
          { nome: "Colegiados", descricao: "Reuniões, pautas e deliberações" },
          { nome: "Pessoas", descricao: "Gestão de pessoas" }
        ]
      },
      {
        nome: "Geral",
        itens: [
          { nome: "Suporte", descricao: "Abertura e acompanhamento de chamados" },
          { nome: "PDF", descricao: "Juntar, dividir e converter arquivos PDF" },
          { nome: "Conhecimento", descricao: "Manuais, guias e procedimentos" },
          { nome: "Ferramentas", descricao: "Utilitários para o dia a dia" },
          { nome: "Chat", descricao: "Conversas entre equipes" },
          { nome: "Inteligência artificial", descricao: "Assistente de IA" }
        ]
      },
      {
        nome: "Governança",
        itens: [
          { nome: "Integridade", descricao: "Canal de denúncias" },
          { nome: "Auditoria", descricao: "Controles, evidências e recomendações" },
          { nome: "Capacitação", descricao: "Cursos e trilhas de aprendizagem" },
          { nome: "LGPD", descricao: "Proteção de dados pessoais" },
          { nome: "Normativos", descricao: "Normas e políticas internas" },
          { nome: "Processo eletrônico", descricao: "Tramitação de processos e documentos" }
        ]
      }
    ]
  }
};
