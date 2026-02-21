let loadedQuestions = [];
document.addEventListener("DOMContentLoaded", function () {
    loadSubjects();
});

function loadSubjects() {
    fetch("/subjects")
        .then(response => response.json())
        .then(data => {
            const subjectSelect = document.getElementById("subject");
            subjectSelect.innerHTML = '<option value="">Select Subject</option>';

            data.forEach(subject => {
                const option = document.createElement("option");
                option.value = subject.subject_id;
                option.textContent = subject.subject_name;
                subjectSelect.appendChild(option);
            });
        })
        .catch(error => {
            console.error("Error loading subjects:", error);
        });
}
document.getElementById("subject").addEventListener("change", function () {
    const subjectId = this.value;
    loadTopics(subjectId);
});
function loadTopics(subjectId) {
    const topicSelect = document.getElementById("topic");
    topicSelect.innerHTML = '<option value="">Select Topic</option>';

    if (subjectId === "") {
        return;
    }

    fetch(`/topics?subject_id=${subjectId}`)
        .then(response => response.json())
        .then(data => {
            data.forEach(topic => {
                const option = document.createElement("option");
                option.value = topic.topic_id;
                option.textContent = topic.topic_name;
                topicSelect.appendChild(option);
            });
        })
        .catch(error => {
            console.error("Error loading topics:", error);
        });
}
document.getElementById("getQuestions").addEventListener("click", function () {
    const topicId = document.getElementById("topic").value;
    const difficulty = document.getElementById("difficulty").value;

    if (topicId === "" || difficulty === "") {
        alert("Please select topic and difficulty");
        return;
    }

    window.location.href = `/test?topic_id=${topicId}&difficulty=${difficulty}`;
});

document.getElementById("submitTest").addEventListener("click", function () {

    let score = 0;

    loadedQuestions.forEach(q => {
        const selected = document.querySelector(
            `input[name="question_${q.question_id}"]:checked`
        );

        if (selected && selected.value === q.correct_option) {
            score++;
        }

        // show explanation
        document.getElementById(`explanation_${q.question_id}`)
            .style.display = "block";
    });

    document.getElementById("result").innerHTML =
        `<h2>Your Score: ${score} / ${loadedQuestions.length}</h2>`;

    this.disabled = true; // prevent resubmission
});