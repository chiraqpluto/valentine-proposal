const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionScreen = document.getElementById('question-screen');
const successScreen = document.getElementById('success-screen');

// State to track size of Yes button
let yesScale = 1;

// Function to move the No button
function moveNoButton() {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate available space within the window, but let's keep it chaotic
    // We actually want it to sometimes jump OUT of the container for fun
    const i = Math.floor(Math.random() * (window.innerWidth - btnRect.width));
    const j = Math.floor(Math.random() * (window.innerHeight - btnRect.height));

    noBtn.style.position = 'fixed'; // Break out of flow
    noBtn.style.left = i + 'px';
    noBtn.style.top = j + 'px';

    // Make Yes button bigger every time they try to say no
    yesScale += 0.2;
    yesBtn.style.transform = `scale(${yesScale})`;
}

// Event Listeners for "No"
noBtn.addEventListener('mouseenter', moveNoButton); // Moves when mouse touches it (Desktop)
noBtn.addEventListener('click', moveNoButton);      // Moves on tap (Mobile)

// Event Listener for "Yes"
yesBtn.addEventListener('click', () => {
    questionScreen.classList.add('hidden');
    successScreen.classList.remove('hidden');

    // Trigger Confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#ff8fa3', '#ffffff']
    });
});