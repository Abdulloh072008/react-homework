import logo from './image/image.png';
import group from './image/Group 4.png';
import camputer from './image/camputer.png';
import google from './image/Google_2015_logo 1.png';
import avast from './image/avast.png';
import ebay from './image/ebay.png';
import paypal from './image/paypal.png';
import hubspot from './image/hubspot.png';
import setting from './image/setting btn.png';
import user from './image/user.png';
import shield from './image/shield.png';
import leftright from './image/leftright.png';
import finance from './image/finance.png';
import finance2 from './image/finance2.png';
import camputer1 from './image/campter1.png';
import name from './image/name.png';
import price from './image/Price bar.png';
import './style/App.css';

function App() {
  return (
    <div className="App">

      <nav className='navbar'>
        <div>
          <img src={logo} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <p>Feature</p>
          <p>Download</p>
          <p>Pricing</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <p>Login</p>
          <button className='btnsignup'>Sign up</button>
        </div>
      </nav>

      <main>
        <section className='section'>
          <div style={{ width: "510px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h1 style={{ fontSize: "54px" }}>Develop Your Life With <span style={{ color: "#60E6BA" }}> One Step.</span></h1>
            <p style={{ fontSize: "21px" }}>Pushing the possibilities of the internet. Good for
              the last software. Make it A software night.</p>
            <div className='cointaner'>
              <input className='inpemail' type='text' placeholder='Enter your email' />
              <button className='btnsend'>Send</button>
            </div>
            <div style={{ marginTop: "20px" }}>
              <img src={group} />
            </div>
          </div>
          <div>
            <img src={camputer} />
          </div>
        </section>

        <section style={{ backgroundColor: "#F4FDFA" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "1300px", margin: "auto", padding: "30px 0px" }}>
            <img src={google} />
            <img src={avast} />
            <img src={ebay} />
            <img src={paypal} />
            <img src={hubspot} />
          </div>
        </section>

        <section className='section1'>
          <div className='divgrid'>
            <div className='gridinfo' style={{ border: "1px solid", padding: "25px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "start" }}>
              <img style={{ widows: "75px", height: "75px" }} src={setting} />
              <h3>Easy Settings</h3>
              <h4 >A complete about-face in
                core economic amsterday bilamco progressive.</h4>
            </div>
            <div className='gridinfo' style={{ border: "1px solid", padding: "25px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "start" }}>
              <img style={{ widows: "75px", height: "75px" }} src={user} />
              <h3>User Friendly</h3>
              <h4 >A complete about-face in
                core economic amsterday bilamco progressive.</h4>
            </div>
            <div className='gridinfo' style={{ border: "1px solid", padding: "25px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "start" }}>
              <img style={{ widows: "75px", height: "75px" }} src={shield} />
              <h3>Full secured</h3>
              <h4 >A complete about-face in
                core economic amsterday bilamco progressive.</h4>
            </div>
            <div className='gridinfo' style={{ border: "1px solid", padding: "25px", borderRadius: "10px", display: "flex", flexDirection: "column", gap: "10px", alignItems: "start" }}>
              <img style={{ widows: "75px", height: "75px" }} src={leftright} />
              <h3>Clean Code</h3>
              <h4 >A complete about-face in
                core economic amsterday bilamco progressive.</h4>
            </div>
          </div>
          <div style={{ width: "548px", display: "flex", flexDirection: "column", gap: "30px" }}>
            <h1 style={{ fontSize: "45px" }}>A complete software solution for you.</h1>
            <p style={{ fontSize: "18px" }}>The source of powerful qorld and making future sure. Its a  straight forward software..</p>
            <p style={{ fontSize: "18px" }}>Where possibilities are made possible. We must have expand Possibilities of better tomorrow. The directly secure of your network deliveing  services.</p>
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <button className='btnlearn'>Learn more</button>
              <p style={{ color: "red" }}>Ask?</p>
            </div>
          </div>
        </section>

        <section className='section2'>
          <div style={{ width: "500px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h1 style={{ fontSize: "45px" }}>Discover & growth with analysis.</h1>
            <p style={{ fontSize: "18px" }}>Software with new dimensions. The better future
              and information about the virtual world.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span><svg style={{ width: "20px", color: "#78EFC8" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
              </svg>
              </span>
              <p>Software with new dimensions the better.</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span><svg style={{ width: "20px", color: "#78EFC8" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
              </svg>
              </span>
              <p>Effortlessly manages all your information.</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span><svg style={{ width: "20px", color: "#78EFC8" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
              </svg>
              </span>
              <p>Simple Solutions for Complex Connections.</p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <span><svg style={{ width: "20px", color: "#78EFC8" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
              </svg>
              </span>
              <p>Complete business solutions for customers.</p>
            </div>
          </div>
          <div>
            <img src={finance} />
          </div>
        </section>

        <section className='section3'>
          <div>
            <img src={finance2} />
          </div>
          <div style={{ width: "490px", display: "flex", flexDirection: "column", gap: "20px" }}>
            <h1 style={{ fontSize: "45px" }}>Serving information with  security.</h1>
            <p style={{ fontSize: "18px" }}>The source of powerful qorld and making future sure. Its a  straight forward software. Paired with dynamic image of the actual tool for you.</p>
            <p style={{ fontSize: "18px" }}>Where possibilities are made possible. We must have expand Possibilities of better tomorrow. The directly secure of your network deliveing  services.</p>
          </div>
        </section>

        <section style={{ background: "#F4FDFA" }}>
          <div className='countaner1'>
            <div style={{ width: "480px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <h1 style={{ fontSize: "45px" }}>Get our software</h1>
              <p style={{ fontSize: "18px" }}>The source of powerful qorld and making your future sure. It’s a  straight forward software for you.</p>
              <p style={{ fontSize: "18px" }}>The source of powerful qorld and making future sure. Its a  straight forward software. Paired with dynamic image of the actual tool and the performance.</p>
              <button className='btndownload'>Download now</button>
            </div>
            <div>
              <img src={camputer1} />
            </div>
          </div>
        </section>

        <section>
          <div className='contaner'>
            <h1>Best Pricing Plan</h1>
            <p>Empowering the Internet Generation. Driving the Communication Revolution. <br></br> Technology at the speed of life. Empowered by Innovation.</p>
            <img src={name} />
            <img src={price} />
          </div>
        </section>

        <section className='section4'>
          <div className='contaner2'>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
              <h3>BASIC PLAN</h3>
              <h1>$0</h1>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>Limited Acess Library</p>
                </div>
                <p>Yes</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p style={{textDecoration:"line-through",color:"gray"}}>100+ HTML UI Elements</p>
                </div>
                <p>No</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p style={{textDecoration:"line-through",color:"gray"}}>Hotline Support 24/7</p>
                </div>
                <p>No</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", borderBottom: "1px solid",padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p style={{textDecoration:"line-through",color:"gray"}}>API & extension support</p>
                </div>
                <p>No</p>
              </div>
            </div>
            <button className='btnbuynow'>Buy Plan</button>
          </div>

          <div className='contaner2'>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
              <h3>PREMIUM PLAN</h3>
              <h1>$130</h1>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>Limited Acess Library</p>
                </div>
                <p>Yes</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>100+ HTML UI Elements</p>
                </div>
                <p>Yes</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p style={{textDecoration:"line-through",color:"gray"}}>Hotline Support 24/7</p>
                </div>
                <p style={{color:"gray"}}>No</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", borderBottom: "1px solid",padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p style={{textDecoration:"line-through",color:"gray"}}>API & extension support</p>
                </div>
                <p style={{color:"gray"}}>No</p>
              </div>
            </div>
            <button style={{background:"#F55454",border:"none",color:"white"}} className='btnbuynow'>Buy Plan</button>
          </div>

          <div className='contaner2'>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
              <h3>ULTIMATE PLAN</h3>
              <h1>$210</h1>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>Limited Acess Library</p>
                </div>
                <p>Yes</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>100+ HTML UI Elements</p>
                </div>
                <p>Yes</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>Hotline Support 24/7</p>
                </div>
                <p>Yes</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid", borderBottom: "1px solid",padding: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span><svg style={{ width: "20px", color: "#5EE2B7" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                    <path fill-rule="evenodd" d="M8.603 3.799A4.49 4.49 0 0 1 12 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 0 1 3.498 1.307 4.491 4.491 0 0 1 1.307 3.497A4.49 4.49 0 0 1 21.75 12a4.49 4.49 0 0 1-1.549 3.397 4.491 4.491 0 0 1-1.307 3.497 4.491 4.491 0 0 1-3.497 1.307A4.49 4.49 0 0 1 12 21.75a4.49 4.49 0 0 1-3.397-1.549 4.49 4.49 0 0 1-3.498-1.306 4.491 4.491 0 0 1-1.307-3.498A4.49 4.49 0 0 1 2.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 0 1 1.307-3.497 4.49 4.49 0 0 1 3.497-1.307Zm7.007 6.387a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" />
                  </svg>
                  </span>
                  <p>API & extension support</p>
                </div>
                <p>Yes</p>
              </div>
            </div>
            <button className='btnbuynow'>Buy Plan</button>
          </div>
        </section>
      </main>

      <footer style={{background:"#F4FDFA"}}>
        <div className='contaner5'>
          <div style={{width:"244px"}}>
            <img src={logo} />
            <p style={{marginTop:"15px"}}>Software with new look. Live the life that you expect.</p>
          </div>
          <div>
            <h3>Useful link</h3>
            <p style={{marginTop:"15px"}}>Behance</p>
            <p style={{marginTop:"5px"}}>Dribbble</p>
          </div>
          <div>
            <h3>Support</h3>
            <p style={{marginTop:"15px"}}>Conditions</p>
            <p style={{marginTop:"5px"}}>Privecy and policy</p>
          </div>
          <div>
            <h3>Contact us</h3>
            <p style={{marginTop:"15px"}}>(773) 217-8810</p>
            <p style={{marginTop:"5px"}}>Downers Grove, IL 60515</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
