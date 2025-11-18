import React from 'react'
import './staticProject.css'

function staticProject() {
  return (
    <body>
    <div className="main-container">
        <div className="name-container">
            <div className="logo-block">
                  <img className="logo-image" src="logo.jpg"/>  
            </div>
            <div className="content-block">
                <h1 className="main-heading">First Week Progress</h1>
                <p className="main-desc">HTML & CSS Task</p>
            </div>
        </div>
        <div className="nav-container">
            <ul className="nav">
                <a href="#" className="hlink">
                    <li>Topics</li>
                </a>
                <a href="#" className="hlink">
                    <li>Examples</li>
                </a>
                <a href="#" className="hlink">
                    <li>Contact</li>
                </a>
            </ul>
        </div>
    </div>
    <div className="hello-container">
        <div className="text-container">
            <h1 className="main-heading">Hello!!, Welcome to my Project</h1>
            <p className="con-desc">This page shows what I practiced so far -- <br/>HTML, CSS, and a little JavaScript conceptually. <br/>The colors, layout and examples are pure HTML & CSS.</p>
            <a href="#sectionConcepts">
                <button className="con-2-btn">See Topics</button>
            </a>
        </div>
        <div className="img-container">
            <img src="laptop.png" className="lap-img"/>
        </div>
    </div>
    <div className="topics-container" id="sectionConcepts">
        <h2 className="main-heading">Let's see the topics from today's learning...</h2>
        <div className="containers-div">
            <div className="topic-con">
                <h3 className="topic-head">1. Headings & Text</h3>
                <p className="con-desc">Use h1 to h6 for structure. Keep headings<br/> conciss and semantic to help accessibility and SO.</p>
            </div>
            <div className="topic-con">
                <h3 className="topic-head">2. Lists</h3>
                <p className="con-desc">Use ordered or unordered lists for steps or topics.<br/> Avoid using lists for layout.</p>
            </div>
            <div className="topic-con">
                <h3 className="topic-head">Buttons</h3>
                <p className="con-desc">Explore the DOM and add interactivity with events.</p>
            </div>
        </div>
    </div>
    <div className="under-go-container">
        <h2 className="main-heading">The under go topics are</h2>
        <div className="concept-con">
            <div className="topic-con">
                <h3 className="topic-head">1. HTML (HyperText Markup Language)</h3>
                <p className="con-desc">Heading tags(h1.,.h6) for structure. Keep headings<br/>concise and semantic to help ccessibility and SEO.</p>
                <a href="#">
                    <button className="con-2-btn">Click Here</button>
                </a>
            </div>
            <div className="topic-con">
                <h3 className="topic-head">2. CSS (Cascading Style Sheets)</h3>
                <p className="con-desc">a. Selectors(className, id, tag)<br/>b. CSS Attributes(font-family, color, font-size, etc)</p>
                <a href="#">
                    <button className="con-2-btn">Click Here</button>
                </a>
            </div>
            <div className="topic-con">
                <h3 className="topic-head">3. Js (JavaScript)</h3>
                <p className="con-desc">Event Listener</p>
                <a href="#">
                    <button className="con-2-btn">Click Here</button>
                </a>
            </div>
        </div>
    </div><br/>
    <a href="#" target="_blank">
        <button className="con-2-btn">Explore More</button>
    </a>
</body>
  )
}

export default staticProject