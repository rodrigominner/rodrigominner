/*
 * Catálogo do portal. Este é o único arquivo a editar para incluir ou ativar um sistema.
 *
 *   destaques: botões grandes no topo (de 1 a 3).
 *     nome, descricao, url
 *     Sem url, o botão aparece como "Endereço ainda não cadastrado" e não é clicável.
 *
 *   grupos: lista da parte de baixo.
 *     nome    sozinho, aparece em "Em construção"
 *     url     ao preencher, o item vira link em "Outros sistemas"
 *
 * Aceita apenas endereços https:// ou caminhos iniciados por "/".
 */
window.PORTAL = {
  administrativo: {
    destaques: [
      {
        nome: "NAVCON",
        descricao: "Gestão de contratos",
        url: "https://gestao.navbrasil.gov.br/navcon"
      },
      {
        nome: "Fundo Fixo",
        descricao: "Controle de caixa",
        url: "https://gestao.navbrasil.gov.br/fundofixo"
      },
      {
        nome: "PDF",
        descricao: "Ferramentas para PDF",
        url: "https://pdf.navbrasil.gov.br/"
      }
    ],
    grupos: [
      {
        nome: "Gestão",
        itens: [
          { nome: "Plano de contratações" },
          { nome: "Riscos" },
          { nome: "Projetos" },
          { nome: "Viagens" },
          { nome: "Patrimônio" },
          { nome: "Estratégia" },
          { nome: "Orçamento" },
          { nome: "Almoxarifado" },
          { nome: "Frota" },
          { nome: "Colegiados" },
          { nome: "Pessoas" }
        ]
      },
      {
        nome: "Geral",
        itens: [
          { nome: "Suporte" },
          { nome: "Conhecimento" },
          { nome: "Ferramentas" },
          { nome: "Chat" },
          { nome: "Inteligência artificial" }
        ]
      },
      {
        nome: "Governança",
        itens: [
          { nome: "Integridade" },
          { nome: "Auditoria" },
          { nome: "Capacitação" },
          { nome: "LGPD" },
          { nome: "Normativos" },
          { nome: "Processo eletrônico" }
        ]
      }
    ]
  }
};
