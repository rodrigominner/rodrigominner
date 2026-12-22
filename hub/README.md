# Gestão Administrativa: portal de sistemas da NAV Brasil

Página estática, sem etapa de compilação e sem dependências externas (a fonte é servida localmente).

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Gestão Administrativa: NAVCON, Fundo Fixo e grupos Gestão, Geral e Governança |
| `portal/sistemas.js` | Catálogo de sistemas (único arquivo a editar no dia a dia) |

## Ativar um sistema

Em `portal/sistemas.js`, acrescente `url` ao item. Ele sai de "Sistemas em planejamento" e vira link em "Outros sistemas":

```js
{ nome: "Projetos", url: "https://..." }
```

Para virar botão grande no topo, mova o item para `destaques` (até 3) e acrescente uma `descricao` curta.

O `index.html` traz também os dois botões fixos no HTML, para funcionar sem JavaScript. Se o endereço do NAVCON ou do Fundo Fixo mudar, atualize os dois arquivos.

## Publicação

O portal ocupa a raiz de `gestao.navbrasil.gov.br`, onde hoje está o NAVCON. Antes de publicar:

1. Confirme que o NAVCON funciona por completo em `/navcon`: login, logout, redirecionamentos, cookies, arquivos estáticos e links enviados por e-mail.
2. Faça backup da configuração do proxy e teste em homologação.
3. Publique o portal na raiz e valide os dois botões.

Exemplo para nginx, a adaptar ao ambiente. Só os caminhos do portal são capturados; os demais seguem as regras existentes:

```nginx
location = /                 { root /var/www/portal; try_files /index.html =404; }
location = /index.html       { root /var/www/portal; }
location /portal/            { root /var/www/portal; }
```

Para reverter, remova esses blocos e recarregue o nginx.
