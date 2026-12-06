function GamesPage() {
    const games = [
        {
            href: "/tetris.html",
            title: "Tetris",
            category: "Puzzle",
            description: "A classic block-stacking game.",
            cardClass: "tetris-card",
        },
        {
            href: "/dr-madio.html",
            title: "Dr. Mario",
            category: "Puzzle",
            description: "Match pills and eliminate every virus.",
            cardClass: "dr-mario-card",
        },
        {
            href: "/code-luna.html",
            title: "Code: Luna",
            category: "Programming",
            description: "Program modular robots to collect resources before you run out.",
            cardClass: "code-luna-card",
        },
    ];

    return (
        <div className="page">
            <Header />
            <main className="games-page">
                <h1 className="games-title">Play Games</h1>
                <p className="games-intro">Choose a game to play.</p>
                <div className="games-carousel" role="region" aria-label="Available games">
                    {games.map(game => (
                        <a
                            className={`game-card ${game.cardClass}`}
                            href={game.href}
                            key={game.href}
                        >
                            <div className={`game-card-thumbnail ${game.cardClass}`}>
                                <span className="game-card-label">{game.category}</span>
                            </div>
                            <div className="game-card-details">
                                <h2>{game.title}</h2>
                                <p>{game.description}</p>
                                <span className="game-card-action">Play now</span>
                            </div>
                        </a>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById("root"))
    .render(<GamesPage />);
