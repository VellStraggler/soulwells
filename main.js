function MainPage() {
  return (
    <div className="page">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

function Main() {
    return (
        <div className="contents">
            <div className="welcome">
                <div className="welcome-text"> 
                  <img src="assets/mee.jpg"></img>
                  <h1>Welcome!</h1>
                  <p>
                    This is my official portfolio page. You'll find a quick-download feature on my resume page,
                    links to websites I've made on my websites page, and a little personal history on my timeline.
                    Feel free to look around!
                  </p>
                  <h2>A little bit about me</h2>
                  <p>I like the problem-solving aspect of programming, and especially graphics/UI. I've made game engines,
                    physics engines, graphical manipulation programs, and more. My current language of choice is TypeScript,
                    but Kotlin is a very close second. Besides coding, I've worked
                    as a professional pianist, a mover, a factory worker, a fast food worker, and a landscaper.
                  </p>
                  <p>
                    I was big on art in high school, and have a dormant Youtube music channel that never took off, but I 
                    want to get back into it one day. I do well in the gym, but I gave up cross country. I used to write music,
                    but now I only write it for my video game projects. Check them out!
                  </p>
                </div>
            </div>
        </div>
    );
}

// Mount to DOM
ReactDOM.createRoot(document.getElementById("root"))
    .render(<MainPage />);