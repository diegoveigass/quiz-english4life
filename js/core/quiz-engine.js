// Lógica pura do quiz: embaralhar, montar a fila de perguntas e corrigir respostas.
// Não mexe no DOM — quem desenha a tela é o app.js.
(function () {
  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Tamanho de uma rodada. O banco de cada aula pode ser bem maior que isso: cada rodada
  // sorteia um subconjunto, para a sessão não ficar longa demais e para repetir a aula
  // trazer perguntas diferentes.
  var ROUND = { standalone: 14, passages: 1 };

  // Monta a fila de perguntas de uma aula: perguntas avulsas sorteadas + blocos de leitura
  // (as perguntas de cada texto de leitura ficam juntas e na sequência, com o texto anexado
  // em cada uma delas para a tela sempre poder mostrá-lo).
  // lastSeen(id) é opcional: com ele, entram primeiro as que nunca apareceram e depois as mais antigas.
  function freshFirst(list, dayOf) {
    return shuffle(list).sort(function (a, b) { return dayOf(a) - dayOf(b); });
  }

  function buildPlayQueue(aula, lastSeen) {
    var seen = lastSeen || function () { return 0; };
    var standaloneBlocks = freshFirst(aula.questions || [], function (q) { return seen(q.id); })
      .slice(0, ROUND.standalone)
      .map(function (q) {
        return [{ question: q }];
      });

    var passageBlocks = freshFirst(aula.passages || [], function (p) {
      return Math.max.apply(null, p.questions.map(function (q) { return seen(q.id); }));
    })
      .slice(0, ROUND.passages)
      .map(function (passage) {
        return shuffle(passage.questions).map(function (q) {
          return { question: q, passage: passage };
        });
      });

    var blocks = shuffle(standaloneBlocks.concat(passageBlocks));
    var queue = [];
    blocks.forEach(function (block) {
      block.forEach(function (item) {
        queue.push(item);
      });
    });
    return queue;
  }

  function normalize(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/\s+/g, " ")
      // Pontuação no fim não muda a resposta: "goes." e "why is the baby crying?" valem
      // tanto quanto "goes" e "why is the baby crying".
      .replace(/\s*[.!?]+$/, "");
  }

  // Perguntas de várias partes têm uma resposta por linha (array), e só contam como certas se
  // TODAS as partes estiverem certas:
  //   "match" — ligar colunas: pairs [{ left, right }]; a resposta é o "right" escolhido em cada linha.
  //   "multi" — várias lacunas na mesma questão: blanks [{ label, accept: [...] }].
  function isMultiPart(question) {
    return question.type === "match" || question.type === "multi";
  }

  // Retorna { correct: boolean } para uma pergunta de múltipla escolha ou de preencher.
  // Nas de várias partes retorna também { parts: [boolean, ...] }, um resultado por linha.
  function checkAnswer(question, userAnswer) {
    if (question.type === "match") {
      var given = Array.isArray(userAnswer) ? userAnswer : [];
      var matchParts = (question.pairs || []).map(function (pair, i) {
        return given[i] === pair.right;
      });
      return { correct: matchParts.every(Boolean), parts: matchParts };
    }
    if (question.type === "multi") {
      var typed = Array.isArray(userAnswer) ? userAnswer : [];
      var multiParts = (question.blanks || []).map(function (blank, i) {
        return (blank.accept || []).map(normalize).indexOf(normalize(typed[i])) !== -1;
      });
      return { correct: multiParts.every(Boolean), parts: multiParts };
    }
    if (question.type === "mc" || !question.type) {
      return { correct: userAnswer === question.answer };
    }
    var accepted = question.accept && question.accept.length ? question.accept : [question.answer];
    var normalizedAccepted = accepted.map(normalize);
    return { correct: normalizedAccepted.indexOf(normalize(userAnswer)) !== -1 };
  }

  // ---------- Ajuda para frases ----------

  var AGREEMENT = { is: "are", are: "is", was: "were", were: "was", "do": "does", does: "do", have: "has", has: "have", a: "an", an: "a" };

  // Palavras embaralhadas para montar a resposta, com até duas intrusas de concordância. Só vale para
  // questões que pedem a frase inteira; nas outras devolve null.
  function sentenceTiles(question) {
    if (question.type !== "fill" || !question.accept || /_{2,}/.test(question.prompt)) return null;
    var words = question.accept[0].split(/\s+/).map(function (w) {
      return w.replace(/[.,!?;:]+$/, "").replace(/^i(?='|$)/, "I");
    }).filter(Boolean);
    if (words.length < 4) return null;
    if (words[0] !== "I" && words[0].indexOf("I'") !== 0) words[0] = words[0].charAt(0).toLowerCase() + words[0].slice(1);
    var extra = words.map(function (w) { return AGREEMENT[w.toLowerCase()]; }).filter(function (w, i, all) {
      return w && words.indexOf(w) === -1 && all.indexOf(w) === i;
    });
    return shuffle(words.concat(shuffle(extra).slice(0, 2)));
  }

  function plain(str) {
    return normalize(str).replace(/[.,!?;:]+(?=\s|$)/g, "");
  }

  function checkTiles(question, words) {
    return { correct: question.accept.map(plain).indexOf(plain(words.join(" "))) !== -1 };
  }

  // ---------- Erro de digitação ----------

  // Uma letra trocada, sobrando ou faltando, ou duas vizinhas invertidas.
  function oneSlip(a, b) {
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    var i = 0;
    while (i < a.length && a[i] === b[i]) i += 1;
    var restA = a.slice(i), restB = b.slice(i);
    return restA.slice(1) === restB.slice(1) || restA.slice(1) === restB || restA === restB.slice(1) ||
      (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2));
  }

  // A resposta errada parece só um tropeço no teclado? Exige uma única palavra diferente, com 5 letras
  // ou mais e o mesmo final: trocar o final (live/lives, play/played) é erro de gramática. Nos temas de
  // ortografia nunca vale, porque a letra é justamente o que se treina.
  function isTypo(question, given) {
    if (question.type !== "fill" || /spelling/.test(question.topic)) return false;
    var typed = plain(given).split(" ");
    return (question.accept || []).some(function (accepted) {
      var words = plain(accepted).split(" ");
      if (words.length !== typed.length) return false;
      var off = words.map(function (w, i) { return [w, typed[i]]; }).filter(function (p) { return p[0] !== p[1]; });
      return off.length === 1 && off[0][0].length >= 5 && off[0][0].slice(-2) === off[0][1].slice(-2) && oneSlip(off[0][0], off[0][1]);
    });
  }

  window.QuizEngine = {
    freshFirst: freshFirst,
    sentenceTiles: sentenceTiles,
    checkTiles: checkTiles,
    isTypo: isTypo,
    ROUND: ROUND,
    shuffle: shuffle,
    buildPlayQueue: buildPlayQueue,
    isMultiPart: isMultiPart,
    checkAnswer: checkAnswer
  };
})();
