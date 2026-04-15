const navButtons = Array.from(document.querySelectorAll('.nav-item'));
    const screens = Array.from(document.querySelectorAll('.screen'));

    function goToStep(index) {
      navButtons.forEach((btn, i) => btn.classList.toggle('active', i === index));
      screens.forEach((screen, i) => screen.classList.toggle('active', i === index));
    }

    navButtons.forEach((btn) => {
      btn.addEventListener('click', () => goToStep(Number(btn.dataset.step)));
    });

    document.querySelectorAll('[data-go-step]').forEach((btn) => {
      btn.addEventListener('click', () => goToStep(Number(btn.dataset.goStep)));
    });

    const quizOptions = Array.from(document.querySelectorAll('#quizOptions .option'));
    const quizResult = document.getElementById('quizResult');
    const continueFromQuiz = document.getElementById('continueFromQuiz');
    const resetQuiz = document.getElementById('resetQuiz');

    quizOptions.forEach(option => {
      option.addEventListener('click', () => {
        if (option.classList.contains('locked')) return;
        const isCorrect = option.dataset.correct === 'true';

        quizOptions.forEach(btn => {
          btn.classList.add('locked');
          if (btn.dataset.correct === 'true') btn.classList.add('correct');
        });

        if (!isCorrect) {
          option.classList.add('wrong');
          quizResult.className = 'result show fail';
          quizResult.innerHTML = 'Почти. Здесь фраза означает <strong>to use influence or useful connections</strong> — то есть задействовать связи или влияние.';
        } else {
          quizResult.className = 'result show success';
          quizResult.innerHTML = 'Да, всё верно. Здесь речь о том, чтобы <strong>использовать влияние или полезные связи</strong>, чтобы что-то получилось.';
        }
      });
    });

    resetQuiz.addEventListener('click', () => {
      quizOptions.forEach(btn => {
        btn.classList.remove('correct', 'wrong', 'locked');
      });
      quizResult.className = 'result';
      quizResult.innerHTML = '';
    });

    continueFromQuiz.addEventListener('click', () => goToStep(1));

    const userReply = document.getElementById('userReply');
    const charCount = document.getElementById('charCount');
    const feedbackBox = document.getElementById('feedbackBox');
    const feedbackContent = document.getElementById('feedbackContent');
    const prefillAnswer = document.getElementById('prefillAnswer');
    const prefillDemo = document.getElementById('prefillDemo');
    const showFeedback = document.getElementById('showFeedback');

    function updateCharCount() {
      const value = userReply.value.length;
      charCount.textContent = `${value} / 220`;
    }

    function setSampleAnswer() {
      userReply.value = 'Wow, he really pulled some strings for you.';
      updateCharCount();
      goToStep(2);
      userReply.focus();
    }

    prefillAnswer.addEventListener('click', setSampleAnswer);
    prefillDemo.addEventListener('click', setSampleAnswer);
    userReply.addEventListener('input', updateCharCount);
    updateCharCount();

    showFeedback.addEventListener('click', () => {
      const answer = userReply.value.trim();
      if (!answer) {
        userReply.focus();
        return;
      }

      const looksNatural = /pull some strings/i.test(answer);
      feedbackBox.classList.add('show');

      if (looksNatural) {
        feedbackContent.innerHTML = `
          <p><strong>Хорошая реплика.</strong> Фраза использована уместно, и в целом ответ звучит естественно.</p>
          <p><strong>Чуть более natural version:</strong><br>Wow, he really pulled some strings to help you get that interview.</p>
          <small>Почему: эта версия чуть полнее по контексту и звучит немного естественнее в реальной речи.</small>
        `;
      } else {
        feedbackContent.innerHTML = `
          <p><strong>Смысл понятен, но target phrase не использована.</strong> Попробуй встроить именно <em>pull some strings</em> в короткий ответ.</p>
          <p><strong>Возможный вариант:</strong><br>Looks like he pulled some strings to get you that interview.</p>
          <small>Почему: здесь фраза сразу ставит акцент на том, что кто-то использовал связи или влияние.</small>
        `;
      }
    });
