(function () {
  "use strict";
  var dados = window.PORTAL[document.body.dataset.pagina];

  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto) n.textContent = texto;
    return n;
  }
  function urlValida(u) {
    return typeof u === "string" && /^(https:\/\/|\/(?!\/))/.test(u);
  }

  var portas = document.getElementById("destaques");
  portas.textContent = "";
  portas.dataset.total = dados.destaques.length;
  dados.destaques.forEach(function (s) {
    var ativo = urlValida(s.url);
    var li = el("li", "porta");
    var a = el(ativo ? "a" : "div", "porta-area");
    if (ativo) a.href = s.url;
    a.append(
      el("span", "porta-nome", s.nome),
      el("span", "porta-desc", s.descricao),
      el("span", "porta-acao", ativo ? "Acessar" : "Endereço ainda não cadastrado")
    );
    li.append(a);
    portas.append(li);
  });

  function montar(idSecao, filtro) {
    var secao = document.getElementById(idSecao);
    var alvo = secao.querySelector(".grupos");
    dados.grupos.forEach(function (g) {
      var itens = g.itens.filter(filtro);
      if (!itens.length) return;
      var bloco = el("section", "grupo");
      var lista = el("ul", "itens");
      itens.forEach(function (s) {
        var li = el("li", "item");
        var nome = el(urlValida(s.url) ? "a" : "span", "item-nome", s.nome);
        if (urlValida(s.url)) nome.href = s.url;
        li.append(nome, el("span", "item-desc", s.descricao));
        lista.append(li);
      });
      bloco.append(el("h3", "", g.nome), lista);
      alvo.append(bloco);
    });
    secao.hidden = !alvo.children.length;
  }
  montar("disponiveis", function (s) { return urlValida(s.url); });
  montar("planejados", function (s) { return !urlValida(s.url); });
})();
