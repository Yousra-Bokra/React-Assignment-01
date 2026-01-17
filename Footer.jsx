function Footer() {
    return (
        <div>
            <div className="main">

                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
                    alt="React Logo"
                    className="logo"
                />

                <div id="para">
                    <p>
                        Welcome to the <br></br>
                        React community
                    </p>
                </div>

                <div className="button">
                    <button >Get Started</button>

                </div>
            </div>


            <footer className="footer">
      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <h3>Meta Open Source</h3>
          <p>Copyright © Meta Platforms, Inc</p>
          <p>uwu?</p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3>Learn React</h3>
          <ul>
            <li>Quick Start</li>
            <li>Installation</li>
            <li>Describing the UI</li>
            <li>Adding Interactivity</li>
            <li>Managing State</li>
            <li>Escape Hatches</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h3>API Reference</h3>
          <ul>
            <li>React APIs</li>
            <li>React DOM APIs</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h3>Community</h3>
          <ul>
            <li>Code of Conduct</li>
            <li>Meet the Team</li>
            <li>Docs Contributors</li>
            <li>Acknowledgements</li>
          </ul>
        </div>

        {/* Column 5 */}
        <div className="footer-col">
          <h3>More</h3>
          <ul>
            <li>Blog</li>
            <li>React Native</li>
            <li>Privacy</li>
            <li>Terms</li>
          </ul>
        </div>

      </div>
    </footer>


        </div>
    )
}

export default Footer;