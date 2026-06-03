import React from "react";
import "./App.css";


function App() {
  return (
    <div className="card">
      <header>
        <div className="container">
          <nav>
            <div className="right">
              <img src="/images/IMAGE (7).png" alt=""></img>
              <h1>Branding & Design Studio</h1>
              <h2>Double Bay 2028, New York</h2>
            </div>

            <div className="left">
              <i class="fa-solid fa-cart-shopping"></i>
              <div>0</div>

              <button className="contact">contact us</button>
            </div>
          </nav>
        </div>

        <div className="chiziq"></div>
      </header>
      <main>
        <div className="container">
          <section>
            <div className="branding-div">
              <div className="studio">
                <p>Branding & Digital Design sutdio.</p>
              </div>

              <div className="icons">
                <a
                  target="_blank"
                  href="https://www.instagram.com/reels/DY1iNs9g2yu/"
                >
                  <i class="fa-brands fa-instagram">
                    <p>Instagram</p>
                  </i>
                </a>
                <a target="_blank" href="https://x.com/?lang=ru">
                  <i class="fa-brands fa-twitter">Twitter</i>
                </a>
                <a href="https://dribbble.com/">
                  <i class="fa-brands fa-dribbble">Dribble</i>
                </a>
              </div>
            </div>
          </section>

          <section>
            <div className="img-div">
              <div className="images">
                <img src="./images/IMAGE (8).png" alt=""></img>
              </div>
              <div className="img">
                <img src="./images/IMAGE (9).png" alt=""></img>
              </div>
            </div>
          </section>

          <section>
            <div className="creative">
              <div className="creative-div">
                <h3>We're a creative digital studio</h3>
              </div>
              <div className="team-div">
                <p>
                  We are a forward-thinking team of designers and developers
                  driven by passion — and fuelled by curiosity.
                </p>
                <h4>
                  We believe that the human dimensions essential to start any
                  successful project and that this is where splendid emotional
                  relationships between the company and people are born.
                </h4>
                <button>meet the team</button>
              </div>
            </div>
          </section>

          <section>
            <h1 className="teams">Teams and companies we work with</h1>
            <div className="snow">
              <div className="webflow">
                <img src="images/IMAGE (10).png" alt=""></img>
                <img src="images/IMAGE (11).png" alt=""></img>
              </div>
              <div className="rise">
                <img src="images/IMAGE (12).png" alt=""></img>
                <img src="images/IMAGE (13).png" alt=""></img>
              </div>
              <div className="aoob">
                <img src="images/IMAGE (14).png" alt=""></img>
                <img src="images/IMAGE (15).png" alt=""></img>
              </div>
            </div>
            <p className="work">View our work</p>
          </section>
        </div>
        <section>
          <h1 className="our">Our work</h1>
          <div className="images-frame">
            <img src="images/Frame.png" alt=""></img>
          </div>
          <div className="project">
            <p>All project</p>
          </div>
        </section>
        <div className="container">
          <section>
            <h1 className="build">We build EXPERIENCES</h1>
            <div className="Development">
              <div className="design">
                <img src="images/Frame (1).png" alt=""></img>
                <h3>Prototyping</h3>
                <p>Make sure you're building the right product.</p>
              </div>
              <div className="design">
                <img src="images/Frame (1).png" alt=""></img>
                <h3>Web Design</h3>
                <p>Attract and engage your customers with a website.</p>
              </div>
              <div className="design">
                <img src="images/Frame (1).png" alt=""></img>
                <h3>Development</h3>
                <p>Ensure your site performs up to your users’ standards.</p>
              </div>
            </div>
          </section>
          <section>
            <h1 className="Testimonials">Testimonials</h1>

            <div className="completed">
              <img src="images/IMAGE (16).png" alt=""></img>

              <p>
                "Together with the Görm team, we have compiled a new product
                page."
              </p>
              <h4>John Doe Görm Customer</h4>
            </div>
          </section>
          <section>
            <div className="skills">
              <div className="lead">
                <h1 className="h1-skills">Our skills</h1>
                <div className="rating-div">
                  <h3>Graphic Design</h3>
                  <p>80%</p>
                </div>

                <div className="rating-div">
                  <h3>Lead Generation</h3>
                  <p>41%</p>
                </div>
                <div className="rating-div">
                  <h3>Photoshop</h3>
                  <p>70%</p>
                </div>
                <div className="rating-div">
                  <h3>Illustration</h3>
                  <p>100%</p>
                </div>
              </div>
              <div className="left-lead">
                <img src="images/IMAGE (17).png" alt=""></img>
              </div>
            </div>
          </section>
          <section>
            <h1 className="fun">Fun facts</h1>
<div className="markets">
<div className="member">
 <img src="images/IMAGE (18).png" alt=""></img>
  <div className="years-div">
    <h2 className="son">10</h2>
    <p>Years on market</p>
  </div>
</div>
<div className="member">
 <img src="images/IMAGE (19).png" alt=""></img>
  <div className="years-div">
    <h2 className="son">340+</h2>
    <p>Project done</p>
  </div>
</div>
<div className="member">
 <img src="images/IMAGE (20).png" alt=""></img>
  <div className="years-div">
    <h2 className="son">17</h2>
    <p>Hero's member</p>
  </div>
</div>
<div className="member">
 <img src="images/IMAGE (21).png" alt=""></img>
  <div className="years-div">
    <h2 className="son">900+</h2>
    <p>Cups of coffee</p>
  </div>
</div>

</div>

          </section>
          <section>
            <div className="contact-us">
              <div className="contact-img">
<img src="images/Frame (2).png" alt=""></img>
              </div>

            <div className="input">
              <h1>Contact us</h1>
              <input placeholder="Name*" type="text" />
              <input placeholder="Email*" type="email" />
              <input placeholder="Website URL**" type="url" />
              <textarea placeholder="Project Details*" name="" id=""></textarea>
              <button className="send ">SEND PROPOSAL</button>
            </div>

            </div>
          </section>
          <section>
            <h1 className="from-blog">From Blog</h1>

<div className="curating">
  <div className="read-more">
    <img src="images/IMAGE (22).png" alt=""></img>
    <button>Marketing</button>
    <p>Curating a workplace that inspires all of us</p>
    <a href="">Read More</a>
  </div>
  <div className="read-more">
    <img src="images/IMAGE (24).png" alt=""></img>
    <button>Design</button>
    <p>Designers who changed the web with Webflow</p>
    <a href="">Read More</a>
  </div>
</div>
          </section>
          
        </div>
        <section>
          <img className="frame" src="images/Frame (3).png" alt=""></img>
        </section>
      </main>
      <footer>
<div className="container">
      <img src="images/IMAGE (25).png" alt=""></img>
  <div className="footer-div">
    <div className="award">
       <div className="ux">
      <p>Görm is an award UI/UX designs and branding agency based in New York, USA.</p>
      <ol>
        <li><a href="">Home</a></li>
        <li><a href="">About</a></li>
        <li><a href="">Style Guide</a></li>
        <li><a href="">Licensing</a></li>
        <li><a href="">Instructions</a></li>
      </ol>
    </div>
    
  </div>
  
<div className="icon-footer-div">
    <div className="icon">
  
                <a
                  target="_blank"
                  href="https://www.instagram.com/reels/DY1iNs9g2yu/"
                >
                  <i class="fa-brands fa-instagram">
                    <p>Instagram</p>
                  </i>
                </a>
                <a target="_blank" href="https://x.com/?lang=ru">
                  <i class="fa-brands fa-twitter">Twitter</i>
                </a>
                <a href="https://dribbble.com/">
                  <i class="fa-brands fa-dribbble">Dribble</i>
                </a>
   
  </div>
      <div className="number">
                 <a href="">hello@görm.com</a>
  <p>+1 (004) 214 5700</p>
      </div>
  
</div>

  
    </div>
   



</div>




      </footer>
    </div>
  );
}

export default App;
