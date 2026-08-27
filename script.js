const sections = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-link');
const mainNav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');

function showSection(id){
  sections.forEach(section => section.classList.toggle('active', section.id === id));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.section === id));
  window.scrollTo({top:0, behavior:'smooth'});
  mainNav.classList.remove('open');
}
navLinks.forEach(link => link.addEventListener('click', () => showSection(link.dataset.section)));
menuToggle.addEventListener('click', () => mainNav.classList.toggle('open'));

const questions = [
  {
    q:"Which clause lists the attributes desired in the result of a query?",
    options:["FROM","WHERE","SELECT","HAVING"], answer:2,
    explain:"The SELECT clause lists the attributes desired in the result."
  },
  {
    q:"Which keyword is used to eliminate duplicate rows from a query result?",
    options:["ALL","DISTINCT","UNIQUE","REMOVE"], answer:1,
    explain:"The chapter states that DISTINCT after SELECT forces elimination of duplicates."
  },
  {
    q:"Which SQL operator matches any substring in a LIKE pattern?",
    options:["_","%","||","#"], answer:1,
    explain:"% matches any substring, while _ matches any single character."
  },
  {
    q:"When is the HAVING predicate applied?",
    options:["Before relations are read","Before groups are formed","After groups are formed","Only after UPDATE"], answer:2,
    explain:"The chapter explicitly contrasts HAVING (after grouping) with WHERE (before grouping)."
  },
  {
    q:"Which aggregate function returns the number of values?",
    options:["SUM","AVG","COUNT","MAX"], answer:2,
    explain:"COUNT returns the number of values."
  },
  {
    q:"What does NULL signify in the chapter?",
    options:["Zero only","An empty string only","An unknown value or that a value does not exist","A duplicate value"], answer:2,
    explain:"The source defines null as an unknown value or a value that does not exist."
  },
  {
    q:"Which construct is true when the argument subquery is nonempty?",
    options:["NOT EXISTS","EXISTS","UNIQUE","ALL"], answer:1,
    explain:"exists r ⇔ r ≠ ∅."
  },
  {
    q:"What does F <comp> SOME r require?",
    options:["The comparison must be true for every tuple","The relation must be empty","The comparison must be true for at least one tuple","The tuples must all be duplicates"], answer:2,
    explain:"SOME is true when there exists at least one tuple satisfying the comparison."
  },
  {
    q:"Which statement changes values in existing tuples?",
    options:["INSERT","UPDATE","DROP","CREATE"], answer:1,
    explain:"UPDATE changes values in selected tuples."
  },
  {
    q:"Which clause defines a temporary relation available only to the query in which it occurs?",
    options:["CASE","WITH","ORDER BY","ESCAPE"], answer:1,
    explain:"The WITH clause defines a temporary relation for the query in which it occurs."
  }
];

let current = 0;
let selected = Array(questions.length).fill(null);
let checked = Array(questions.length).fill(false);
let score = 0;

function renderQuiz(){
  const q = questions[current];
  document.getElementById('quizCounter').textContent = `Question ${current+1} of ${questions.length}`;
  document.getElementById('quizScore').textContent = `Score: ${score}`;
  document.getElementById('progressBar').style.width = `${((current+1)/questions.length)*100}%`;

  let html = `<div class="quiz-question">${q.q}</div>`;
  q.options.forEach((opt,i)=>{
    let cls = "option";
    if(selected[current] === i) cls += " selected";
    if(checked[current]){
      cls += " disabled";
      if(i === q.answer) cls += " correct";
      if(selected[current] === i && i !== q.answer) cls += " wrong";
    }
    html += `<button class="${cls}" data-answer="${i}">
      <span class="option-letter">${String.fromCharCode(65+i)}</span>${opt}
    </button>`;
  });
  if(checked[current]){
    const correct = selected[current] === q.answer;
    html += `<div class="${correct ? 'important-box':'warning-box'}"><b>${correct ? 'Correct ✓':'Not quite ✗'}</b> ${q.explain}</div>`;
  }
  document.getElementById('quizContent').innerHTML = html;

  document.querySelectorAll('.option').forEach(btn=>{
    btn.addEventListener('click',()=>{
      if(checked[current]) return;
      const answer = Number(btn.dataset.answer);
      selected[current] = answer;
      checked[current] = true;
      if(answer === q.answer) score++;
      renderQuiz();
    });
  });

  document.getElementById('prevBtn').disabled = current === 0;
  document.getElementById('nextBtn').textContent = current === questions.length-1 ? 'Finish Quiz' : 'Next →';
}

document.getElementById('prevBtn').addEventListener('click',()=>{
  if(current>0){current--;renderQuiz();}
});
document.getElementById('nextBtn').addEventListener('click',()=>{
  if(current < questions.length-1){
    current++;
    renderQuiz();
  }else{
    showQuizResult();
  }
});

function showQuizResult(){
  const result = document.getElementById('quizResult');
  let msg = score >= 9 ? "Excellent! You are ready for a strong revision round." :
            score >= 7 ? "Great job! Review the few concepts you missed." :
            score >= 5 ? "Good start! Revisit Definitions and Exam Tips once more." :
            "Keep going! Read the Definitions section and try the quiz again.";
  result.classList.remove('hidden');
  result.innerHTML = `<h3>QUIZ COMPLETE 🎉</h3>
    <p>Your Score</p><div style="font-size:2.4rem;font-weight:900;color:#4b2d80;margin:6px 0">${score} / ${questions.length}</div>
    <p>${msg}</p><br><button class="primary-btn" onclick="restartQuiz()">RESTART QUIZ</button>`;
  result.scrollIntoView({behavior:'smooth',block:'center'});
}
function restartQuiz(){
  current=0;selected=Array(questions.length).fill(null);checked=Array(questions.length).fill(false);score=0;
  document.getElementById('quizResult').classList.add('hidden');
  renderQuiz();
}
renderQuiz();
