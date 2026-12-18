const button = document.getElementById("showMessageButton");
const message = document.getElementById("messageContainer");

message.hidden = true;

button.addEventListener("click", () => {
    message.hidden = !message.hidden;
    button.textContent = message.hidden
        ? "Zobrazit zprávu"
        : "Skrýt zprávu";
});

const facts = [
    "V Česku nosí vánoční dárky tradičně Ježíšek.",
    "Zvoneček často oznamuje příchod Ježíška.",
    "Štědrý večer slavíme 24. prosince.",
    "Podoba Ježíška zůstává pro mnoho dětí tajemstvím.",
    "Každý rok se děti těší na Ježíška a jeho dárky.",
    "Vánoční tradice se liší po celém světě, ale v Česku je Ježíšek hlavní postavou.",
    "Vánoční stromeček je často ozdoben světýlky a ozdobami.",
    "Vánoční koledy jsou oblíbenou součástí českých Vánoc."
];

function showRandomFact() {
    const index = Math.floor(Math.random() * facts.length);
    document.getElementById("fact").textContent = facts[index];
}

function updateCountdown() {
    const now = new Date();
    let christmas = new Date(now.getFullYear(), 11, 24);

    if (now.toDateString() === christmas.toDateString()) {
        document.getElementById("countdown").textContent = "Dnes je Štědrý den!";
        return;
    }

    if (now > christmas) {
        christmas = new Date(now.getFullYear() + 1, 11, 24);
    }

    const days = Math.ceil((christmas - now) / 86400000);
    document.getElementById("countdown").textContent =
        `Do Štědrého dne zbývá ${days} dní.`;
}

updateCountdown();