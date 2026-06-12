 const randomNumber = Math.floor(Math.random() * 100) + 1;

const input = document.getElementById("guessInput");
const button = document.getElementById("checkBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {

    const userGuess = Number(input.value);

    if(userGuess === randomNumber){

        message.textContent = "🎉 Correct! You guessed it!";

    }
    else if(userGuess < randomNumber){

        message.textContent = "📉 Too Low!";

        message.classList.remove("shake");

        void message.offsetWidth;

        message.classList.add("shake");

    }
    else{

        message.textContent = "📈 Too High!";

        message.classList.remove("shake");

        void message.offsetWidth;

        message.classList.add("shake");

    }

});