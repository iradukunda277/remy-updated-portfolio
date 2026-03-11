// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Navbar style on scroll
const navbar = document.querySelector(".navbar");

function handleNavbarScroll() {
    if (!navbar) return;

    if (window.scrollY > 60) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }
}

window.addEventListener("scroll", handleNavbarScroll);
handleNavbarScroll();

// Hero fade-in
window.addEventListener("load", () => {
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) {
        heroContent.classList.add("hero-visible");
    }
});

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
        mobileNav.classList.toggle("open");
    });

    mobileNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileNav.classList.remove("open");
        });
    });
}

// Tic Tac Toe
(function () {
    const cells = document.querySelectorAll(".ttt-cell");
    const statusEl = document.getElementById("ttt-status");
    const restartBtn = document.getElementById("ttt-restart");

    if (!cells.length || !statusEl || !restartBtn) return;

    let currentPlayer = "X";
    let board = ["", "", "", "", "", "", "", "", ""];
    let gameOver = false;

    const winningPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    function setStatus(message, playerHighlight = null) {
        if (playerHighlight) {
            statusEl.innerHTML = `Player <span class="ttt-player">${playerHighlight}</span>, ${message}`;
        } else {
            statusEl.textContent = message;
        }
    }

    function checkWin() {
        for (const pattern of winningPatterns) {
            const [a, b, c] = pattern;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return pattern;
            }
        }
        return null;
    }

    function handleCellClick(e) {
        const cell = e.target;
        const index = Number(cell.dataset.index);

        if (board[index] !== "" || gameOver) return;

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        const winPattern = checkWin();
        if (winPattern) {
            gameOver = true;
            setStatus(`Player ${currentPlayer} wins!`);
            winPattern.forEach(i => cells[i].classList.add("ttt-win"));
            return;
        }

        if (!board.includes("")) {
            gameOver = true;
            setStatus("It's a draw.");
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        setStatus("it's your turn.", currentPlayer);
    }

    function restartGame() {
        board = ["", "", "", "", "", "", "", "", ""];
        currentPlayer = "X";
        gameOver = false;

        cells.forEach(cell => {
            cell.textContent = "";
            cell.classList.remove("ttt-win");
        });

        setStatus("it's your turn.", currentPlayer);
    }

    cells.forEach(cell => cell.addEventListener("click", handleCellClick));
    restartBtn.addEventListener("click", restartGame);

    setStatus("it's your turn.", currentPlayer);
})();