let loadedQuestions = [];

document.addEventListener("DOMContentLoaded", function () {
    loadQuestions(topicId, difficulty);
});

function loadQuestions(topicId, difficulty) {
    fetch(`/questions?topic_id=${topicId}&difficulty=${difficulty}`)
        .then(response => response.json())
        .then(data => {

            loadedQuestions = data;

            const container = document.getElementById("questionsContainer");
            container.innerHTML = "";

            if (data.length === 0) {
                container.innerHTML = "<p>No questions found.</p>";
                return;
            }

            data.forEach((q, index) => {
                container.innerHTML += `
                        <div class="exam-card">
                        <h5>Q${index + 1}. ${q.question_text}</h5>

                        ${createOption(q, "A", q.option_a)}
                        ${createOption(q, "B", q.option_b)}
                        ${createOption(q, "C", q.option_c)}
                        ${createOption(q, "D", q.option_d)}

                        <div class="explanation mt-3 text-muted d-none">
                            <strong>Explanation:</strong> ${q.explanation}
                        </div>
                    </div>
                `;
            });
        })
        .catch(error => {
            console.error("Error loading questions:", error);
        });
}

function createOption(q, letter, text) {
    return `
        <div class="form-check">
            <input class="form-check-input"
                   type="radio"
                   name="question_${q.question_id}"
                   value="${letter}">
            <label class="form-check-label">
                ${letter}. ${text}
            </label>
        </div>
    `;
}

document.getElementById("submitTest").addEventListener("click", function () {

    let score = 0;

    loadedQuestions.forEach(q => {

        const selected = document.querySelector(
            `input[name="question_${q.question_id}"]:checked`
        );

        const explanationDiv = document.querySelector(
            `input[name="question_${q.question_id}"]`
        ).closest(".exam-card")
         .querySelector(".explanation");

        if (selected && selected.value === q.correct_option) {
            score++;
        }

        explanationDiv.classList.remove("d-none");
    });

    document.getElementById("result").innerHTML =
        `<div class="alert alert-success">
            Your Score: ${score} / ${loadedQuestions.length}
        </div>`;

    this.disabled = true;
});