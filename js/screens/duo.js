// Atividades em dupla num celular só (#/duo). Cada atividade vira uma lista de passos
// { who, secret, title, html }. Passo secreto começa coberto, com o aviso de para quem passar o celular.
(function () {
  var esc = UI.esc;
  var d = null; // { type, title, steps, index, open, day, home }

  function list(items) {
    return '<ul class="stack">' + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
  }
  function sentence(text) {
    return '<div class="speech-row">' + UI.en(text) + UI.speakBtn(text) + "</div>";
  }
  function note(text) {
    return '<p class="tip" style="margin-top:1.25rem">' + text + "</p>";
  }

  var STEPS = {
    interview: function (s) {
      var starters = note("Para começar a resposta: " + s.starters.map(UI.en).join("; "));
      return [
        { title: "Pessoa A pergunta, Pessoa B responde", html: list(s.a.map(sentence)) + starters },
        { title: "Pessoa B pergunta, Pessoa A responde", html: list(s.b.map(sentence)) + starters },
        { title: "Conte sobre o outro", html: "<p>Sem olhar as respostas, cada um conta em inglês duas coisas que ouviu do outro.</p>" + note("Atenção aos pronomes: he/she antes do verbo, his/her antes do que é dele ou dela. E verbo no passado!") }
      ];
    },
    dictation: function (s) {
      var how = note("Leia cada frase duas vezes. Toque no som antes, se quiser conferir a pronúncia.");
      return [
        { who: "A", secret: true, title: "Pessoa A lê, Pessoa B escreve", html: list(s.a.map(sentence)) + how },
        { who: "B", secret: true, title: "Pessoa B lê, Pessoa A escreve", html: list(s.b.map(sentence)) + how },
        { title: "Confiram juntos", html: list(s.a.concat(s.b).map(sentence)) }
      ];
    },
    taboo: function (s) {
      function side(words) {
        return list(words.map(function (w) {
          return '<div class="speech-row"><span><strong lang="en" style="font-size:var(--text-l)">' + esc(w.en) + '</strong><br><span class="soft">' + esc(w.pt) + "</span></span>" + UI.speakBtn(w.en) + "</div>";
        })) + note("Ajuda: " + UI.en("It's a thing that... / It's a place where... / You use it to... / It's the opposite of..."));
      }
      return [
        { who: "A", secret: true, title: "Pessoa A explica 3 palavras", html: side(s.words.slice(0, 3)) },
        { who: "B", secret: true, title: "Pessoa B explica 3 palavras", html: side(s.words.slice(3, 6)) },
        { title: "Fechem com frases", html: '<p style="margin-bottom:.75rem">Cada um cria uma frase com uma destas palavras.</p>' + list(s.words.map(function (w) { return sentence(w.ex); })) }
      ];
    },
    dialogue: function (s) {
      function lines(fn) {
        return s.lines.map(function (l, i) { return '<p class="line"><b>' + (i % 2 ? "B" : "A") + "</b>" + UI.en(fn(l)) + "</p>"; }).join("");
      }
      function firstWords(l) {
        var w = l.split(" ");
        return (w.length <= 3 ? w[0] : w.slice(0, 2).join(" ")) + " ...";
      }
      return [
        { title: "Ouçam e leiam em voz alta", html: UI.speakBtn(s.lines.join(" "), "Ouvir o diálogo") + '<div style="margin-top:.75rem">' + lines(function (l) { return l; }) + "</div>" + note("Depois troquem os papéis e leiam de novo.") },
        { title: "Agora quase de cor", html: lines(firstWords) + note("Só o começo de cada fala. Não precisa sair igual, precisa fazer sentido.") },
        { title: "Improviso", html: "<p>" + esc(s.twist) + "</p>" + (s.extra ? note("Desafio extra: " + esc(s.extra)) : "") }
      ];
    },
    listening: function (s) {
      var controls = Speech.controls(s.text) + '<div style="margin-top:1.25rem"></div>';
      return [
        { title: "Ouçam duas vezes, sem anotar", html: controls },
        { title: "Respondam separados, no papel", html: controls + list(s.q.map(function (q) { return UI.en(q[0]); })) + note("Não vale olhar a resposta do outro! Comparem em inglês: " + UI.en("I think... / Are you sure?")) },
        { title: "Confiram", html: controls + list(s.q.map(function (q) { return UI.en(q[0]) + '<br><strong class="done" lang="en">' + esc(q[1]) + "</strong>"; })) + '<p class="panel" lang="en" style="margin-top:1.25rem">' + esc(s.text) + "</p>" }
      ];
    },
    infogap: function (s) {
      function toFind(facts) {
        return '<p style="margin-bottom:.75rem">Descubra, perguntando em inglês. Anote no papel:</p>' + list(facts.map(function (f) { return "<strong>" + esc(f[0]) + "</strong>"; }));
      }
      function answers(facts) {
        return list(facts.map(function (f) { return '<span class="soft">' + esc(f[0]) + "</span>" + sentence(f[1]); })) + note("Responda só o que for perguntado. Não mostre a tela!");
      }
      return [
        { title: "Pessoa B vai descobrir", html: toFind(s.a) },
        { who: "A", secret: true, title: "Pessoa A responde", html: answers(s.a) },
        { title: "Pessoa A vai descobrir", html: toFind(s.b) },
        { who: "B", secret: true, title: "Pessoa B responde", html: answers(s.b) },
        { title: "Perguntas-modelo", html: '<p style="margin-bottom:.75rem">Comparem com as perguntas que vocês fizeram.</p>' + list(s.a.concat(s.b).map(function (f) { return sentence(f[2]); })) }
      ];
    }
  };

  // day só vem no treino das férias: terminar marca o bloco daquele dia como feito.
  function play(type, set, day) {
    var words = day == null ? Vacation.TOTAL_DAYS - 1 : day;
    var content = Vacation.duoContent(type, set, words);
    d = { type: type, title: content.title, steps: STEPS[type](content), index: 0, open: false, day: day, home: location.hash || "#/today" };
    Habit.begin();
    Router.go("#/duo");
  }

  function exit() {
    Router.back(d.home);
  }

  function move(delta) {
    Speech.stop();
    Habit.tick(240);
    d.index += delta;
    d.open = false;
    render();
  }

  function render() {
    var step = d.steps[d.index];
    var covered = step.secret && !d.open;
    var last = d.index === d.steps.length - 1;
    // Passos com botões de ouvir soltos ganham a velocidade no topo; Speech.controls já traz a sua.
    var speed = /data-act="speak"/.test(step.html) && !/data-speed/.test(step.html) ? Speech.speedControl() : "";
    var forward = covered ? UI.btn("open", "Estou com o celular", "btn-primary") : UI.btn("next", last ? "Terminar" : "Próximo passo", "btn-primary");
    UI.mount(
      '<div class="stage">' + UI.stageTop(Math.round((d.index / d.steps.length) * 100), "Passo " + (d.index + 1) + " de " + d.steps.length) +
      '<div class="stage-body"><p class="topic">' + Vacation.DUO_LABELS[d.type].name + ": " + esc(d.title) + "</p>" +
      (covered
        ? '<div class="flash">' + UI.icon("phone", 48) + "<h1>Passe o celular para a Pessoa " + step.who + '</h1><p class="soft">A outra pessoa não pode ver a tela.</p></div>'
        : '<h1 style="margin-bottom:1rem">' + esc(step.title) + "</h1>" + speed + step.html) + "</div>" +
      '<div class="dock' + (d.index ? ' btn-pair">' + UI.btn("prev", "Anterior") : '" style="display:grid">') + forward + "</div></div>",
      {
        title: Vacation.DUO_LABELS[d.type].name,
        immersive: true,
        handlers: {
          exit: exit,
          open: function () { d.open = true; render(); },
          prev: function () { move(-1); },
          next: function () {
            if (!last) return move(1);
            Habit.tick(240);
            Habit.complete();
            if (d.day != null) Vacation.markDone(d.day, "duo");
            exit();
          }
        }
      }
    );
  }

  Screens.duo = function () {
    if (!d) return Router.replace("#/today");
    render();
  };
  Screens.duo.play = play;
})();
