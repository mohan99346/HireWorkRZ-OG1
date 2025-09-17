
import Valueproposition from "../Components/Valuepropositions";
import "../Styles/Landingpg.css"
import payment from "../assets/payment.jpg"
import hiring from "../assets/Hiring.png"
import flexcolab from "../assets/flexcolab.png"
import talent from "../assets/talent.png"
import firstimg from "../assets/firstimg.jpg"
import verified from "../assets/verified.png"
import "tailwindcss";
import Categories from "../Components/Categories";

function Landingpg(){
    return(
        //Main Container
       <div className="container">
        
        <div className="nav-bar">
            <h1>HireWorkRZ</h1>
          
            <div className="right-cta">
            <button>Login in</button>
            <button>Sign up</button>
            </div>
         </div>

         <div className="hero-topfold">
            <div className="left">
            <h1>“Hire Smarter. Work Freely. Grow Together” </h1>
            <h5>“HireWorkrz is the freelancing platform where businesses find the right talent and freelancers find the right opportunities — all in one place.” </h5>
          <div className="primary-cta">
          <button>Hire freelancers</button>
          <button>Find Work</button>
           </div>
          </div>
          <div className="img">
            <img src={firstimg}/>
          </div>
         
         </div>
         <div className="why">
            <h1>Why HireWorkrz?</h1>
            <h4>“We make freelancing simple, safe, and scalable”</h4>
            <div className="propotions">
                <Valueproposition 
                title = "Safe & Secure Payments" 
                subtitle = "Guaranteed, on-time payments for every project"
                content = "Make project done Get Your payment immediatly"
                image = {payment}
                 direction="row"
                />
                <Valueproposition 
                title = "Faster Hiring" 
                subtitle = "Post a job and connect with freelancers instantly"
                content = "Make project done Get Your payment immediatly"
                image = {hiring}
               direction="row-reverse"
                />
                <Valueproposition 
                title = "Skilled Talent Pool" 
                subtitle = "From developers to designers, find experts in every field."
                content = "Make project done Get Your payment immediatly"
                image = {talent}
                 direction="row"
                />
                 <Valueproposition 
                title = "Verified & Trusted" 
                subtitle = "Every freelancer and client is screened for reliability."
                content = "Make project done Get Your payment immediatly"
                image = {verified}
                 direction="row-reverse"
                />
                 <Valueproposition 
                title = "Flexible Collaboration" 
                subtitle = "Work on short gigs or build long-term partnerships."
                content = "Make project done Get Your payment immediatly"
                image = {flexcolab}
                 direction="row"
                />
                </div>
                </div>
              <div className="steps">
                <h1>Getting Started is Easy</h1>
                <div className="freelancersteps">
                  <h2>Are you a Freelancer?</h2>
                  <h3>Step 1</h3>
                  <h4>Create Your Profile</h4>
                  <h5>Showcase your skills and expertise.</h5>
                  <h3>Step 2</h3>
                  <h4>Find Projects</h4>
                  <h5>Browse jobs that match your talent</h5>
                  <h3>Step 3</h3>
                  <h4>Work & Earn</h4>
                  <h5>Deliver great results, get paid on time</h5>
                  <button>Get Start Today!</button>
                </div>
                <div className="clientsteps">
                  <h2>Are you a client looking for a Skilled People?</h2>
                  <h3>Step 1</h3>
                  <h4>Post Your Project</h4>
                  <h5>Describe what you need done</h5>
                  <h3>Step 2</h3>
                  <h4>Connect & Collaborate</h4>
                  <h5>Review proposals and choose your freelancer</h5>
                  <h3>Step 3</h3>
                  <h4>Pay Securely</h4>
                  <h5>Approve the work and release payments safely.</h5>
                  <button>Find Now!</button>
                </div>
              </div>
              <div className="popular-categories">
                <h1>Explore Our Top Categories</h1>
                <div className="cat-container">
                  <Categories categorie="💻 Web & App Development"/>
                   <Categories categorie="🎨 Graphic Design & UI/UX"/>
                    <Categories categorie="📝 Content Writing & Copywriting"/>
                    <Categories categorie="📊 Data Entry & Virtual Assistance"/>
                      <Categories categorie="📢 Digital Marketing & SEO"/>
                       <Categories categorie="🎥 Video Editing & Animation"/>
                       <button>Browse All Categories</button>
                </div>
              </div>
              <div className="Deeptrust">
                <h1>The Future of Freelancing is Here</h1>
                 <h3>“We’re building a platform where talent and businesses don’t just meet they thrive together.”</h3>
                 <div className="mini-features">
                  <div className="mini-1">
                  <h2>Lower Fees, Higher Value –<small> Keep more of what you earn</small></h2>
                  </div>
                  <div className="mini-2">
                  <h2>Smart Matching – <small>AI-powered suggestions connect the right freelancer with the right project</small></h2>
                  </div>
                  <div className="mini-3">
                  <h2>Seamless Experience – <small>Work, chat, and track payments from one platform</small></h2>
                  </div>

                 </div>
              </div>
              <div className="secondary-call">
                <h1>Ready to Take the Next Step?</h1>
               <h3>“Whether you’re here to hire talent or showcase your skills, HireWorkrz is the place to make it happen.”</h3>
              <div className="sc-buttons">
                <button>Start Hiring</button>
                <button>Start Working</button>
              </div>
              </div>
              <div className="footer">
                <div className="brand">
                  <h2>HireWorkrz</h2>
                  <h3>“A freelancing platform built to connect businesses with top talent and help freelancers find meaningful opportunities.”</h3>
                   </div>
                   <div className="footer-sets">
                    <div className="quick-links">
                      <h4>Home</h4>
                       <h4>Browse Freelancers</h4>
                        <h4>Browse Projects</h4>
                         <h4>Categories</h4>
                          <h4>Pricing</h4>
                           <h4>How It Works</h4>
                    </div>
                    <div className="for-clients">
                      <h4>Post a Project</h4>
                      <h4>Find Freelancers</h4>
                      <h4>Project Management</h4>
                      <h4>Secure Payments</h4>
                    </div>
                    <div className="for-freelancers">
                      <h4>Find Work</h4>
                      <h4>Create Profile</h4>
                      <h4>Proposal Tips</h4>
                      <h4>Payment Protection</h4>
                    </div>
                    <div className="company">
                      <h4>About Us</h4>
                       <h4>Careers </h4>
                        <h4>Blog / Resources</h4>
                         <h4>Contact Us</h4>
                    </div>
                    <div className="legal">
                      <h4>Terms & Conditions</h4>
                      <h4>Privacy Policy</h4>
                      <h4>Refund Policy</h4>
                      <h4>Security</h4>
                    </div>
                    <div className="support">
                      <h4>Help Center</h4>
                       <h4>FAQs</h4>
                        <h4>Live Chat / Email Support</h4>
                         <h4>Report a Problem</h4>
                    </div>
                    <div className="social-media">
                      <h4>LinkedIn</h4>
                       <h4>Twitter (X)</h4>
                        <h4>Instagram</h4>
                         <h4>YouTube</h4>
                         </div>
                         <div className="copyrights">
                          <h4>© 2025 HireWorkrz. All Rights Reserved</h4>
                         </div>
                      
                    </div>
                   </div>
              
                   
                 
              </div>

           
       
      
    )
}
export default Landingpg