const button = document.getElementById("askBtn");
const question = document.getElementById("question");
const response = document.getElementById("response");

button.addEventListener("click", async () => {

    const userQuestion = question.value.trim();

    if (userQuestion === "") {
        response.innerHTML = "⚠ Please enter a question.";
        return;
    }

    response.innerHTML = "⏳ Thinking...";

    try {

        const res = await fetch("https://ask-gemini.onrender.com/ask", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: userQuestion
            })

        });

        const data = await res.json();

        response.innerHTML = data.answer;

    } catch (error) {

        console.log(error);

        response.innerHTML = "❌ Something went wrong.";

    }

});