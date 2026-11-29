document.addEventListener('DOMContentLoaded', function() {
  const shakeBtn   = document.getElementById('shake-btn');
  const answerText = document.getElementById('answer-text');
  const ballOuter  = document.querySelector('.ball-outer');

  // Read the hidden input and split it back into an array
  const answers = document.getElementById('all-answers').value.split('|||');

  function getRandomAnswer() {
    return answers[Math.floor(Math.random() * answers.length)];
  }

  function displayNewAnswer() {
    const newAnswer = getRandomAnswer();
    answerText.style.opacity = '0';
    answerText.style.transform = 'scale(0.8)';
    setTimeout(() => {
      answerText.textContent = newAnswer;
      answerText.style.opacity = '1';
      answerText.style.transform = 'scale(1)';
    }, 300);
  }

  function shakeBall() {
    ballOuter.classList.add('shaking');
    setTimeout(() => {
      displayNewAnswer();
      ballOuter.classList.remove('shaking');
    }, 250);
  }

  shakeBtn.addEventListener('click', shakeBall);
  answerText.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
});