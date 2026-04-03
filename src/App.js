import './App.css';

function App() {
  return (
    <div className="App">

      <nav className="navbar">
        <h2>My Portfolio</h2>
        <div>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="about">
        <h1>👋 Hi, I'm Teslim</h1>
        <p>Frontend Developer | React Learner</p>
        <a href="/cv.pdf" download>
        <button>Download CV</button>
        </a>
      </section>

      <section id="projects">
        <h2>Projects</h2>

        <div className="projects-container">
    
          <div className="card">
            <h3>Weather App 🌤</h3>
            <a href="https://teslim-weather.netlify.app/" target="_blank">
              View Code
            </a>
          </div>

          <div className="card">
            <h3>Calculator 🧮</h3>
            <a href="https://teslim-calculator.netlify.app/" target="_blank">
              View Code
            </a>
          </div>

          <div className="card">
            <h3>Quiz App ❓</h3>
            <a href="https://teslim-quiz-app.netlify.app/" target="_blank">
              View Code
            </a>
          </div>

        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Email: jimohteslim2016@gmail.com</p>
      </section>

    </div>
  );
}

export default App;