/* =========================================================================
   terminal.js — the interactive prompt centerpiece
   vanilla, no deps. command registry + history + tab-complete + easter eggs.
   ========================================================================= */
(function () {
  'use strict';

  var body = document.getElementById('term-body');
  if (!body) return;

  var USER = 'shady', HOST = 'hebbianloop', PATH = '~';
  var history = [];
  var histIdx = -1;

  // ---- helpers ----------------------------------------------------------
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function scrollDown() { body.scrollTop = body.scrollHeight; }

  function printEcho(cmd) {
    var line = el('div', 'term-line');
    line.innerHTML =
      '<span class="user">' + USER + '@' + HOST + '</span>' +
      '<span class="path">:' + PATH + '$</span> ' +
      '<span class="cmd">' + escapeHtml(cmd) + '</span>';
    body.appendChild(line);
  }
  function printOut(html) {
    var out = el('div', 'term-out', html);
    body.appendChild(out);
  }
  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---- command registry -------------------------------------------------
  var COMMANDS = {
    help: {
      desc: 'list available commands',
      run: function () {
        var rows = Object.keys(COMMANDS)
          .filter(function (k) { return !COMMANDS[k].hidden; })
          .map(function (k) {
            return '  <span class="k">' + k.padEnd(12) + '</span> ' + COMMANDS[k].desc;
          });
        printOut('available commands:\n' + rows.join('\n') +
          '\n\n  <span class="ok">tip</span>  Tab to complete · &#8593;/&#8595; for history · `clear` to reset');
      }
    },

    whoami: {
      desc: 'who is this',
      run: function () {
        printOut(
          '<b>Shady El Damaty, Ph.D.</b>\n' +
          'neuroscientist · identity infrastructure · agentic systems\n\n' +
          '<span class="k">role</span>     co-founder &amp; CEO, <a href="https://human.tech" target="_blank" rel="noopener">human.tech</a> (Holonym Foundation)\n' +
          '<span class="k">based</span>    Paris, France &#183; building in Bridgetown, Barbados\n' +
          '<span class="k">thesis</span>   mechanistic models of human behavior, applied to tools\n' +
          '           that shift the balance of power back to the individual\n\n' +
          '<span class="ok">&#8627;</span> a mind modeling itself.'
        );
      }
    },

    work: {
      desc: 'active projects & products',
      run: function () {
        printOut(
          '<span class="k">[1] human.tech / Holonym</span>   shipping &#183; co-founder &amp; ceo\n' +
          '    identity layer underneath agentic AI — WaaP, Passport,\n' +
          '    Human Network, Trident ID. <a href="https://human.tech" target="_blank" rel="noopener">human.tech</a>\n\n' +
          '<span class="k">[2] shimmer</span>               running &#183; founder\n' +
          '    personal agent that models me by reading my own KB.\n' +
          '    <a href="https://github.com/hebbianloop/shimmer" target="_blank" rel="noopener">github.com/hebbianloop/shimmer</a>\n\n' +
          '<span class="k">[3] glimmer</span>               research &#183; CAISc 2026 (submitted)\n' +
          '    AI-native neuroimaging as knowledge-graph navigation.\n' +
          '    <a href="https://github.com/hebbianloop/caisc2026-glimmer-paper" target="_blank" rel="noopener">github.com/hebbianloop/caisc2026-glimmer-paper</a>\n\n' +
          '<span class="k">[4] Opscientia</span>            active &#183; founder &amp; director\n' +
          '    decentralized infrastructure for open science.'
        );
      }
    },

    read: {
      desc: 'essays — the writing',
      run: function () {
        printOut(
          '<span class="k">essays</span> &#183; a plain-language series companion to the work\n\n' +
          '  [1] Why probing lies (and what to trust instead)        <span class="ok">drafted</span>\n' +
          '  [2] The reading test where we wrote the book            in progress\n' +
          '  [3] Bits, not vibes &#8212; brains &amp; AIs on one ruler        planned\n' +
          '  [5] The hyperspace of languages &#8212; the interpretability tax  planned\n\n' +
          '<span class="warn">&#8226;</span> one idea per essay. lead with the analogy, end with the stakes.\n' +
          'see the series &#8595;  <a href="#writing">/writing</a>'
        );
      }
    },

    research: {
      desc: 'selected publications + CV',
      run: function () {
        printOut(
          'Ph.D. Neuroscience, Georgetown (2020). NIJ-funded PI ($150K).\n\n' +
          '<span class="k">2026</span>  Reproducibility as Knowledge Graph Navigation: Glimmer — CAISc (submitted)\n' +
          '<span class="k">2022</span>  <a href="https://doi.org/10.3389/fpsyg.2022.1017317" target="_blank" rel="noopener">Adolescent Cognitive Maturity Index</a> — Frontiers in Psychology\n' +
          '<span class="k">2020</span>  Social-Strain &#8594; Violence &amp; Altered Social Norms (dissertation)\n' +
          '<span class="k">2016</span>  DHA &amp; prefrontal impulse control — FASEB J\n' +
          '<span class="k">2011</span>  P450 catalysts for artemisinin derivatives — J. Am. Chem. Soc.\n\n' +
          '&#8595; <a href="doc/shadyeldamaty-longcv.pdf" target="_blank" rel="noopener">full CV</a>   ' +
          '&#8595; <a href="doc/annotated-bibliography.pdf" target="_blank" rel="noopener">annotated bibliography</a>'
        );
      }
    },

    about: {
      desc: 'the through-line',
      run: function () {
        printOut(
          'The same operator runs at every scale:\n\n' +
          '   model the <b>brain</b>  &#8594;  build identity rails for <b>humans</b>\n' +
          '   &#8594;  build an <b>agent</b> that models the person who built it.\n\n' +
          'neuroscience &#8594; decentralized science &#8594; identity &#8594; personal AI.\n' +
          'one recurrent function, calling itself at higher abstraction.\n\n' +
          'see the full story &#8595;  <a href="#about">/about</a>'
        );
      }
    },

    contact: {
      desc: 'open channels',
      run: function () {
        printOut(
          '<span class="k">email</span>     <a href="mailto:shady@holonym.id">shady@holonym.id</a>\n' +
          '<span class="k">twitter</span>   <a href="https://twitter.com/hebbianloop" target="_blank" rel="noopener">@hebbianloop</a>\n' +
          '<span class="k">linkedin</span>  <a href="https://www.linkedin.com/in/seldamat/" target="_blank" rel="noopener">in/seldamat</a>\n' +
          '<span class="k">github</span>    <a href="https://github.com/hebbianloop" target="_blank" rel="noopener">hebbianloop</a>'
        );
      }
    },

    loop: {
      desc: 'the brand, explained',
      run: function () {
        printOut(
          'neurons that fire together, wire together. — D.O. Hebb\n\n' +
          '   <span class="k">neuron</span> &#8594; <span class="k">brain</span> &#8594; <span class="k">identity</span> &#8594; <span class="k">agent</span>\n' +
          '      &#8627;________________________________&#8593;\n' +
          '           the same loop, all the way up.'
        );
      }
    },

    ls: {
      desc: 'list sections',
      run: function () {
        printOut('<a href="#work">work/</a>   <a href="#research">research/</a>   <a href="#about">about/</a>   <a href="#contact">contact/</a>   <span class="path">.loop</span>');
      }
    },

    clear: {
      desc: 'clear the screen',
      run: function () { body.innerHTML = ''; }
    },

    // ---- hidden easter eggs ----
    sudo: {
      hidden: true,
      desc: '',
      run: function () { printOut('<span class="warn">nice try.</span> this mind models itself — it doesn\'t take orders. &#128520;'); }
    },
    'rm': {
      hidden: true, desc: '',
      run: function () { printOut('<span class="warn">refused.</span> you can\'t delete a recurrent process. it just re-fires.'); }
    },
    hire: {
      hidden: true, desc: '',
      run: function () { printOut('we\'re always hiring aligned builders at <a href="https://human.tech" target="_blank" rel="noopener">human.tech</a>. say hi &#8594; <a href="mailto:shady@holonym.id">shady@holonym.id</a>'); }
    },
    echo: {
      hidden: true, desc: '',
      run: function (args) { printOut(escapeHtml(args.join(' ')) || ''); }
    },
    fortune: {
      hidden: true, desc: '',
      run: function () {
        var lines = [
          '&ldquo;Recoverability is not representation.&rdquo;',
          '&ldquo;A reading test where we wrote the book.&rdquo;',
          '&ldquo;The map is not the territory &#8212; but you can still patch the map and watch the territory move.&rdquo;',
          '&ldquo;Neurons that fire together, wire together.&rdquo;',
          '&ldquo;Build worlds small enough to hold the answer key.&rdquo;'
        ];
        // index varies by how many commands have been run this session
        printOut('<span class="ok">&#10070;</span> ' + lines[history.length % lines.length]);
      }
    }
  };

  // command aliases
  var ALIAS = { who: 'whoami', projects: 'work', cv: 'research', pubs: 'research', essays: 'read', writing: 'read', '?': 'help', man: 'help', '': null };

  // ---- execute ----------------------------------------------------------
  function exec(raw) {
    var input = raw.trim();
    if (input === '') return;
    history.push(input); histIdx = history.length;
    printEcho(input);

    var parts = input.split(/\s+/);
    var name = parts[0].toLowerCase();
    var args = parts.slice(1);
    if (ALIAS.hasOwnProperty(name) && ALIAS[name]) name = ALIAS[name];

    var cmd = COMMANDS[name];
    if (cmd) { cmd.run(args); }
    else {
      printOut('<span class="warn">command not found:</span> ' + escapeHtml(parts[0]) +
        '  &#8212; type <span class="k">help</span>');
    }
    appendInputLine();
    scrollDown();
  }

  // ---- input line (re-created after each command) -----------------------
  var inputEl;
  function appendInputLine() {
    var old = document.getElementById('term-input-line');
    if (old) old.remove();

    var line = el('div', 'term-input-line');
    line.id = 'term-input-line';
    line.innerHTML =
      '<span class="prompt"><span class="user">' + USER + '@' + HOST + '</span>' +
      '<span class="path">:' + PATH + '$</span></span>';
    inputEl = el('input');
    inputEl.id = 'term-input';
    inputEl.setAttribute('autocomplete', 'off');
    inputEl.setAttribute('autocapitalize', 'off');
    inputEl.setAttribute('spellcheck', 'false');
    inputEl.setAttribute('aria-label', 'terminal input');
    line.appendChild(inputEl);
    body.appendChild(line);

    inputEl.addEventListener('keydown', onKey);
    focusInput();
  }

  // focus without yanking the page/scroll position to the terminal
  function focusInput() {
    if (inputEl) { try { inputEl.focus({ preventScroll: true }); } catch (e) { inputEl.focus(); } }
  }

  function onKey(e) {
    if (e.key === 'Enter') {
      var v = inputEl.value; inputEl.value = '';
      exec(v);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx > 0) { histIdx--; inputEl.value = history[histIdx]; moveCaretEnd(); }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx < history.length - 1) { histIdx++; inputEl.value = history[histIdx]; moveCaretEnd(); }
      else { histIdx = history.length; inputEl.value = ''; }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      var cur = inputEl.value.toLowerCase().trim();
      if (!cur) return;
      var matches = Object.keys(COMMANDS).filter(function (k) {
        return !COMMANDS[k].hidden && k.indexOf(cur) === 0;
      });
      if (matches.length === 1) inputEl.value = matches[0];
      else if (matches.length > 1) { printEcho(inputEl.value); printOut(matches.join('   ')); appendInputLine(); }
    }
  }
  function moveCaretEnd() {
    var v = inputEl.value; inputEl.value = ''; inputEl.value = v;
  }

  // keep focus when clicking anywhere in the terminal
  body.addEventListener('click', function () { focusInput(); });

  // ---- boot sequence ----------------------------------------------------
  var BOOT = [
    '<span class="ok">hebbianloop // personal terminal v1.0</span>',
    'booting recurrent process ......... <span class="ok">ok</span>',
    'loading me/ knowledge base ........ <span class="ok">ok</span>',
    ''
  ];
  function boot(i) {
    if (i < BOOT.length) {
      printOut(BOOT[i]);
      scrollDown();
      setTimeout(function () { boot(i + 1); }, i === 0 ? 120 : 260);
    } else {
      COMMANDS.whoami.run();
      printOut('\ntype <span class="k">help</span> to explore, or <span class="k">work</span> / <span class="k">research</span> / <span class="k">contact</span>.');
      appendInputLine();
      scrollDown();
    }
  }
  boot(0);

  // ---- scroll reveal (progressive enhancement) --------------------------
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (n) { io.observe(n); });
    // safety net: never leave content hidden if the observer misfires
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.in)').forEach(function (n) { n.classList.add('in'); });
    }, 2200);
  } else {
    document.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in'); });
  }
})();
