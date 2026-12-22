// Tela de exercício (#/quiz): mostra uma pergunta por vez, corrige na hora e termina no resumo.
// A rodada vem de Rounds. Tipos de pergunta: escolha (mc), digitar (fill), ligar (match) e várias
// lacunas (multi). Responder altera só o que mudou na tela, sem redesenhar tudo, para não perder o foco.
(function () {
  var esc = UI.esc;
  var session = null;
  var options = []; // opções embaralhadas da pergunta atual (mc e match)
  var transcriptOpen = false;
  var MAX_EXTRA = 3; // questões a mais por rodada, uma para cada tema errado
  // Ajuda para frases inteiras: { words, placed, open }. null quando a questão não tem essa ajuda.
  var tiles = null;
  var helped = false; // abriu a ajuda nesta questão
  var typoWarned = false;

  function $(sel) { return UI.el("view").querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(UI.el("view").querySelectorAll(sel)); }
  function item() { return session.queue[session.index]; }

  // Sem "type" mas com "options" também é escolha: esquecer o campo numa aula nova não quebra a tela.
  function isChoice(q) {
    return q.type !== "fill" && !QuizEngine.isMultiPart(q) && Array.isArray(q.options) && q.options.length > 0;
  }

  function open() {
    session = Rounds.load();
    if (!session) return Router.replace("#/today");
    Habit.begin();
    renderQuestion();
  }

  function exit() {
    Router.back(Rounds.home(session.source));
  }

  // ---------- Lacunas ----------

  function promptHtml(q) {
    if (q.type === "multi") return esc(q.prompt);
    return esc(q.prompt).replace(/_{2,}/g, '<span class="gap"><span class="sr-only">lacuna</span></span>');
  }

  // Escreve a resposta dentro da frase. Com mais de uma lacuna, a opção vem separada por " / ".
  function fillGaps(text) {
    var gaps = $all(".prompt .gap");
    var parts = gaps.length > 1 ? text.split(/\s+\/\s+/) : [text];
    if (parts.length !== gaps.length) return;
    gaps.forEach(function (gap, i) {
      if (parts[i]) gap.textContent = parts[i];
      else gap.innerHTML = '<span class="sr-only">lacuna</span>';
    });
  }

  // ---------- Pergunta ----------

  function contextHtml(it) {
    var q = it.question;
    var p = it.passage;
    if (p && p.audio) {
      return '<div class="listen stack"><h2>' + esc(p.title) + "</h2>" + Speech.controls(p.audio) +
        '<div data-transcript>' + (transcriptOpen ? transcriptHtml(p.audio) : UI.btn("transcript", "Mostrar transcrição")) + "</div></div>";
    }
    if (q.listen) return '<div class="listen">' + Speech.controls(q.listen) + "<div data-transcript></div></div>";
    if (!p) return "";
    var previous = session.queue[session.index - 1];
    var first = !previous || !previous.passage || previous.passage.id !== p.id;
    return '<div class="passage">' + UI.fold(esc(p.title), '<p class="passage-text" lang="en">' + esc(p.text) + "</p>", first || passageOpen) + "</div>";
  }
  var passageOpen = true;

  function transcriptHtml(text) {
    return '<p class="passage-text" lang="en" style="margin-top:.75rem">' + esc(text) + "</p>";
  }

  // Corretor e sugestões do teclado desligados: senão o celular entrega ou estraga a resposta.
  var TYPING = 'type="text" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" class="field"';

  function answerHtml(q) {
    if (q.type === "match") {
      return q.pairs.map(function (pair, i) {
        return '<div class="part"><label for="part-' + i + '">' + esc(pair.left) + '</label><select class="field" id="part-' + i + '"><option value="">Escolha</option>' +
          options.map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join("") + "</select></div>";
      }).join("");
    }
    if (q.type === "multi") {
      return q.blanks.map(function (blank, i) {
        return '<div class="part"><label for="part-' + i + '">' + esc(blank.label) + '</label><input id="part-' + i + '" ' + TYPING +
          ' enterkeyhint="' + (i === q.blanks.length - 1 ? "done" : "next") + '"></div>';
      }).join("");
    }
    if (isChoice(q)) {
      return '<fieldset><legend class="sr-only">Opções</legend>' + options.map(function (o, i) {
        return '<label class="choice"><input type="radio" name="answer" value="' + i + '"><span>' + esc(o) + "</span></label>";
      }).join("") + "</fieldset>";
    }
    return '<label class="sr-only" for="answer">Sua resposta</label><input id="answer" ' + TYPING + ' enterkeyhint="done" placeholder="Digite sua resposta">' +
      (tiles ? '<div class="help">' + UI.btn("help", "Preciso de ajuda: montar com palavras") + "</div>" : "");
  }

  // ---------- Ajuda: montar a frase ----------

  function tileBtn(i, disabled) {
    return UI.btn("tile", esc(tiles.words[i]), "", 'lang="en" data-i="' + i + '"' + (disabled ? " disabled" : ""));
  }

  function renderTiles() {
    $("[data-answer]").innerHTML =
      '<div class="tiles tiles-line" role="group" aria-label="Sua frase" aria-live="polite">' + tiles.placed.map(function (i) { return tileBtn(i); }).join("") + "</div>" +
      '<div class="tiles tiles-bank" role="group" aria-label="Palavras">' + tiles.words.map(function (w, i) { return tileBtn(i, tiles.placed.indexOf(i) !== -1); }).join("") + "</div>" +
      '<p class="help soft small">Toque nas palavras na ordem. Pode sobrar palavra.</p><div class="help">' + UI.btn("type", "Voltar a digitar") + "</div>";
  }

  function openHelp() {
    if (session.answered) return;
    tiles.open = true;
    helped = true;
    $("[data-feedback]").innerHTML = "";
    renderTiles();
    $(".tiles-bank .btn").focus({ preventScroll: true });
  }

  function closeHelp() {
    if (session.answered) return;
    tiles.open = false;
    $("[data-answer]").innerHTML = answerHtml(item().question);
    $("#answer").focus();
  }

  function moveTile(btn) {
    if (session.answered) return;
    var i = Number(btn.getAttribute("data-i"));
    var at = tiles.placed.indexOf(i);
    if (at === -1) tiles.placed.push(i);
    else tiles.placed.splice(at, 1);
    $("[data-feedback]").innerHTML = "";
    renderTiles();
    var focus = (at !== -1 && $('.tiles-bank [data-i="' + i + '"]')) || $(".tiles-bank .btn:not(:disabled)") || $("[data-act=main]");
    focus.focus({ preventScroll: true });
  }

  function prepareOptions(q) {
    options = [];
    if (q.type === "match") {
      // Sem repetição: o mesmo "right" pode valer para várias linhas (exercícios de classificar).
      options = QuizEngine.shuffle(q.pairs.map(function (p) { return p.right; }).filter(function (r, i, all) { return all.indexOf(r) === i; }));
    } else if (isChoice(q)) {
      options = q.keepOrder ? q.options.slice() : QuizEngine.shuffle(q.options);
    }
  }

  function renderQuestion() {
    var it = item();
    var q = it.question;
    var typing = !isChoice(q) && q.type !== "match";
    session.answered = false;
    transcriptOpen = false;
    helped = false;
    typoWarned = false;
    var words = QuizEngine.sentenceTiles(q);
    tiles = words && { words: words, placed: [], open: false };
    prepareOptions(q);
    ProgressStore.markSeen(q.id);

    UI.mount(
      '<div class="stage">' +
      UI.stageTop(Math.round((session.index / session.queue.length) * 100), '<span class="sr-only">Questão </span>' + (session.index + 1) + " de " + session.queue.length) +
      '<div class="stage-body"><p class="topic">' + (it.extra ? "Mais uma do tema que você errou: " : "") + esc(Lessons.topicLabel(q.topic)) + "</p>" +
      contextHtml(it) +
      '<h1 class="prompt">' + promptHtml(q) + "</h1>" +
      '<div data-answer>' + answerHtml(q) + "</div></div>" +
      '<div class="dock"><div class="feedback" role="status" data-feedback></div>' +
      UI.btn("main", "Verificar", "btn-primary btn-wide") + "</div></div>",
      {
        title: Rounds.title(session.source),
        immersive: true,
        focus: typing && !it.passage && !q.listen ? "#answer, #part-0" : ".prompt",
        handlers: {
          exit: exit,
          help: openHelp,
          type: closeHelp,
          tile: moveTile,
          main: function () { if (session.answered) next(); else check(); },
          transcript: function () {
            transcriptOpen = true;
            $("[data-transcript]").innerHTML = transcriptHtml(it.passage.audio);
          }
        }
      }
    );
    wire(q);
  }

  function wire(q) {
    var answer = $("[data-answer]");
    answer.addEventListener("input", function (evt) {
      if (!$("[data-feedback]").hasAttribute("data-final")) $("[data-feedback]").innerHTML = "";
      if (isChoice(q)) fillGaps(options[Number(evt.target.value)]);
      else if (evt.target.id === "answer") fillGaps(evt.target.value.trim());
    });
    // Enter corrige, ou pula para a próxima lacuna vazia. O preventDefault evita que o mesmo Enter
    // aperte o botão "Próxima", que recebe o foco logo em seguida.
    answer.addEventListener("keydown", function (evt) {
      if (evt.key !== "Enter" || evt.isComposing || evt.target.closest("button")) return;
      evt.preventDefault();
      if (evt.repeat || session.answered) return;
      var empty = $all("[data-answer] input[type=text]").filter(function (i) { return !i.value.trim(); })[0];
      if (empty && empty !== evt.target) empty.focus();
      else check();
    });
    var fold = $(".passage details");
    if (fold) {
      passageOpen = fold.open;
      fold.addEventListener("toggle", function () { passageOpen = fold.open; });
    }
  }

  // ---------- Correção ----------

  function readAnswer(q) {
    if (tiles && tiles.open) return tiles.placed.length ? tiles.placed.map(function (i) { return tiles.words[i]; }) : null;
    if (QuizEngine.isMultiPart(q)) {
      var parts = $all("[data-answer] .field").map(function (f) { return f.value.trim(); });
      return parts.every(Boolean) ? parts : null;
    }
    if (isChoice(q)) {
      var picked = $("[data-answer] input:checked");
      return picked ? options[Number(picked.value)] : null;
    }
    return $("#answer").value.trim() || null;
  }

  function check() {
    var it = item();
    var q = it.question;
    var given = readAnswer(q);
    var feedback = $("[data-feedback]");
    if (given === null) {
      feedback.innerHTML = '<p class="verdict is-wrong">' +
        (isChoice(q) ? "Escolha uma opção primeiro." : QuizEngine.isMultiPart(q) ? "Complete todas as linhas primeiro." : tiles && tiles.open ? "Monte a frase primeiro." : "Digite sua resposta primeiro.") + "</p>";
      return;
    }

    var result = tiles && tiles.open ? QuizEngine.checkTiles(q, given) : QuizEngine.checkAnswer(q, given);
    // Tropeço no teclado: avisa uma vez, sem mostrar a resposta, e deixa corrigir.
    if (!result.correct && !typoWarned && !(tiles && tiles.open) && QuizEngine.isTypo(q, given)) {
      typoWarned = true;
      feedback.innerHTML = '<p class="verdict">Quase. Confira a ortografia e verifique de novo.</p>';
      $("#answer").focus();
      return;
    }
    session.answered = true;
    Habit.tick();
    session.results.push({ topic: q.topic, correct: result.correct });
    ProgressStore.recordAnswer(it.aulaId || session.source.aulaId, q.topic, result.correct);
    Mistakes.record({ question: q, passage: it.passage, aulaId: it.aulaId || session.source.aulaId, mistakeId: it.mistakeId }, result.correct && !helped);
    if (!result.correct) addExtra(it);
    // Salva já apontando para a próxima: recarregar a página não deixa responder a mesma duas vezes.
    if (session.index + 1 < session.queue.length) {
      Rounds.save({ source: session.source, queue: session.queue, index: session.index + 1, results: session.results, startedAt: session.startedAt });
    } else {
      Rounds.finish(session);
    }

    markAnswer(q, given, result);
    feedback.setAttribute("data-final", "");
    feedback.innerHTML =
      '<p class="verdict ' + (result.correct ? "is-right" : "is-wrong") + '">' + UI.icon(result.correct ? "check" : "close", 22) + (result.correct ? (helped ? "Certo, com ajuda" : "Certo") : "Não foi essa") + "</p>" +
      (!result.correct && !QuizEngine.isMultiPart(q) ? "<p>Resposta: <strong>" + esc(expected(q)) + "</strong></p>" : "") +
      "<p>" + esc(q.explanation) + "</p>" +
      (result.correct && helped ? '<p class="soft">Ela volta amanhã para você tentar digitar sozinho.</p>' : "");
    var main = $("[data-act=main]");
    main.textContent = session.index + 1 < session.queue.length ? "Próxima" : "Ver resultado";
    main.focus({ preventScroll: true });
  }

  // Errou: no fim da rodada entra outra questão do mesmo tema, nunca a mesma. Uma por tema.
  function addExtra(it) {
    var topic = it.question.topic;
    var extras = session.queue.filter(function (i) { return i.extra; });
    if (it.extra || extras.length >= MAX_EXTRA || extras.some(function (i) { return i.question.topic === topic; })) return;
    var aulaId = it.aulaId || session.source.aulaId;
    var other = Lessons.sibling(aulaId, topic, session.queue.map(function (i) { return i.question.id; }));
    if (other) session.queue.push({ question: other, aulaId: aulaId, extra: true });
  }

  function expected(q) {
    return q.type === "fill" && q.accept && q.accept.length ? q.accept[0] : q.answer;
  }

  function markAnswer(q, given, result) {
    var cls = function (ok) { return ok ? "is-right" : "is-wrong"; };
    $("[data-answer]").classList.add("locked");
    $all("[data-answer] input, [data-answer] select").forEach(function (f) { f.disabled = true; });
    $all(".prompt .gap").forEach(function (g) { g.classList.add(cls(result.correct)); });

    if (isChoice(q)) {
      $all(".choice").forEach(function (label, i) {
        var right = options[i] === q.answer;
        if (!right && options[i] !== given) return;
        label.classList.add(cls(right));
        label.insertAdjacentHTML("beforeend", UI.icon(right ? "check" : "close", 20));
      });
    } else if (result.parts) {
      $all("[data-answer] .field").forEach(function (f, i) {
        f.classList.add(cls(result.parts[i]));
        if (!result.parts[i]) {
          f.insertAdjacentHTML("afterend", '<p class="part-expected">Resposta: <strong>' + esc(q.type === "match" ? q.pairs[i].right : q.blanks[i].accept[0]) + "</strong></p>");
        }
      });
    } else if (tiles && tiles.open) {
      $(".tiles-line").classList.add(cls(result.correct));
      $all("[data-answer] .btn").forEach(function (b) { b.disabled = b.closest(".tiles-bank") !== null; });
    } else {
      $("#answer").classList.add(cls(result.correct));
    }
    // O que foi ouvido só aparece depois de responder.
    var slot = $("[data-transcript]");
    if (slot && !transcriptOpen) slot.innerHTML = transcriptHtml(q.listen || item().passage.audio);
  }

  function next() {
    Speech.stop();
    Habit.tick(60);
    session.index += 1;
    if (session.index < session.queue.length) renderQuestion();
    else renderSummary();
  }

  // ---------- Resumo ----------

  function resourcesHtml(topics) {
    var keys = topics.map(function (t) { return window.QUIZ_TOPIC_RESOURCE_MAP[t]; }).filter(function (k, i, all) {
      return k && all.indexOf(k) === i;
    });
    if (!keys.length) return "";
    return '<section class="section"><h2>Para reforçar o que você errou</h2>' + keys.map(function (key) {
      var group = window.QUIZ_RESOURCES[key];
      return UI.fold(esc(group.label), '<ul class="links">' + group.links.map(function (l) {
        return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.title) + '</a> <span class="soft small">(' + esc(l.type) + ", abre em outra aba)</span></li>";
      }).join("") + "</ul>", keys.length === 1);
    }).join("") + "</section>";
  }

  function renderSummary() {
    var results = session.results;
    var right = results.filter(function (r) { return r.correct; }).length;
    var byTopic = {};
    results.forEach(function (r) {
      var t = (byTopic[r.topic] = byTopic[r.topic] || { right: 0, total: 0 });
      t.total += 1;
      if (r.correct) t.right += 1;
    });
    var missed = Object.keys(byTopic).filter(function (t) { return byTopic[t].right < byTopic[t].total; });
    var ordered = missed.concat(Object.keys(byTopic).filter(function (t) { return missed.indexOf(t) === -1; }));

    UI.mount(
      '<div class="stage"><div class="stage-top"><button type="button" class="icon-btn" data-act="exit" aria-label="Sair">' + UI.icon("close") + "</button></div>" +
      '<div class="stage-body"><p class="soft">' + esc(Rounds.title(session.source)) + "</p>" +
      '<h1 class="score">' + right + " de " + results.length + "</h1>" +
      '<p style="margin-top:.5rem">' + (missed.length
        ? "Você errou em " + UI.plural(missed.length, "tema", "temas") + ". As questões erradas foram para o caderno de erros."
        : "Você acertou tudo nesta rodada.") + "</p>" + Habit.panelHtml() +
      '<section class="section"><h2>Por tema</h2><ul class="rows">' + ordered.map(function (t) {
        var ok = byTopic[t].right === byTopic[t].total;
        return '<li class="row"><span class="row-main">' + esc(Lessons.topicLabel(t)) + "</span><strong" + (ok ? ' class="done"' : "") + ">" + byTopic[t].right + " de " + byTopic[t].total + "</strong></li>";
      }).join("") + "</ul></section>" + resourcesHtml(missed) + "</div>" +
      '<div class="dock btn-pair">' + (session.source.kind === "mistakes" && !Mistakes.due() ? '<a class="btn" href="#/progress">Ver progresso</a>' : UI.btn("again", "Fazer outra")) + UI.btn("exit", "Concluir", "btn-primary") + "</div></div>",
      {
        title: "Resultado",
        immersive: true,
        handlers: { exit: exit, again: function () { Rounds.start(session.source); } }
      }
    );
  }

  Screens.quiz = open;
})();
