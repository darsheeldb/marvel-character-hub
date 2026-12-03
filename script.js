const characters = {
  Deadpool: ["Rapid healing", "Improvises with swords", "Talkative and unpredictable"],
  Wolverine: ["Rapid healing, enhanced senses, retractable claws", "Close-range fighting", "Independent and protective"],
  Cable: ["Advanced equipment and time travel", "Plans ahead and fights tactically", "Serious and mission-focused"]
};
const first = document.querySelector("#first-character");
const second = document.querySelector("#second-character");

function updateComparison() {
  const status = document.querySelector("#compare-status");
  const details = document.querySelector("#compare-details");
  details.replaceChildren();
  if (first.value === second.value) {
    status.textContent = "Choose two different characters to compare.";
    return;
  }
  status.textContent = "Comparing " + first.value + " and " + second.value + ".";
  ["Abilities", "Fighting style", "Personality"].forEach((trait, index) => {
    const section = document.createElement("section");
    const title = document.createElement("h3");
    title.textContent = trait;
    const list = document.createElement("dl");
    for (const name of [first.value, second.value]) {
      const term = document.createElement("dt");
      const detail = document.createElement("dd");
      term.textContent = name;
      detail.textContent = characters[name][index];
      list.append(term, detail);
    }
    section.append(title, list);
    details.append(section);
  });
}
if (first && second) {
  first.addEventListener("change", updateComparison);
  second.addEventListener("change", updateComparison);
  updateComparison();
}

const quizAnswers = [
  ["healing", "Deadpool often addresses the reader directly."],
  ["claws", "Wolverine is known for his retractable claws."],
  ["technology", "Cable uses advanced equipment during his missions."],
  ["time", "Cable is a soldier whose stories often involve time travel."]
];
const quiz = document.querySelector("#marvel-quiz");
if (quiz) {
  const result = document.querySelector("#quiz-result");
  const feedback = document.querySelector("#quiz-feedback");

  quiz.addEventListener("reset", () => {
    result.textContent = "";
    feedback.replaceChildren();
    quiz.querySelector("select").focus();
  });

  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    feedback.replaceChildren();
    let score = 0;
    quizAnswers.forEach(([answer, explanation], index) => {
      const correct = document.querySelector("#question" + (index + 1)).value === answer;
      if (correct) score += 1;
      const item = document.createElement("li");
      item.textContent = (correct ? "Correct. " : "Missed. ") + explanation;
      feedback.append(item);
    });
    result.textContent = "You scored " + score + " out of 4. See the answer explanations below.";
  });
}

const form = document.querySelector("#feedback-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const message = document.querySelector("#message").value.trim();
    const favorite = document.querySelector("#favorite").value;
    const topic = form.querySelector("input[name=topic]:checked").value;
    const preview = document.querySelector("#feedback-preview");
    if (!name || !message) {
      preview.hidden = true;
      document.querySelector("#feedback-status").textContent = "Enter a name and feedback using more than spaces.";
      document.querySelector(name ? "#message" : "#name").focus();
      return;
    }
    document.querySelector("#feedback-summary").textContent = name + " chose " + favorite + " and commented on " + topic.toLowerCase() + ".";
    document.querySelector("#feedback-message").textContent = message;
    preview.hidden = false;
    document.querySelector("#feedback-status").textContent = "Preview ready below. Your feedback stayed on this page.";
  });
}
