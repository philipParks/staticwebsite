import { useState } from 'react'
import booSVG from './assets/icons/mascot.svg'
import heroImg from './assets/3Dboo.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        {/* <div>
          <nav>
            <Link to="/">Home</Link> |{' '}
            <Link to="/projects">Projects</Link> |{' '}
            <Link to="/contact">Contact</Link>
          </nav>

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div> */}
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="A black ghost wearing a red tie" />
        </div>
        <div>
          <h1>Booyesum</h1>
          <p>
            This sight is under construction.
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://booyesum.com/" target="_blank">
                <img className="logo" src={booSVG} alt="" />
                Explore Booyesum
              </a>
            </li>
            <li>
              <a href="https://booyesum.com/" target="_blank">
                <img className="button-icon" src={booSVG} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Booyesum community</p>
          <ul>
            <li>
              <a href="https://github.com/philipParks" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://facebook.com/booyesum" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#facebook-icon"></use>
                </svg>
                Facebook
              </a>
            </li>
            <li>
              <a href="https://facebook.com/booyesum" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#icon-close"></use>
                </svg>
                Close
              </a>
            </li>
            <li>
              <a href="https://facebook.com/booyesum" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#icon-menu"></use>
                </svg>
                Menu
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
