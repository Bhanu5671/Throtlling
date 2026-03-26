import React from 'react'
import './App.css'

export default function App() {

  const throtlling = (fn, delay) => {
    let lastCall = 0;

    return function (...args) {
      const nowCall = new Date().getTime();

      if ((nowCall - lastCall) >= delay) {
        lastCall = nowCall
        fn(...args);
      }
    }
  }

  const submitHandler = () => {
    console.log("Submit Handler Call")
  }

  const throtllingCall = throtlling(submitHandler, 3000)

  return (
    <div className="app">
      <div className="bgOrbs">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>
      <section className="container">
        <div className="hero">
          <div className="heroLeft">
            <p className="kicker">Throttling Form (UI only)</p>
            <h1 className="heroTitle">
              Interactive <span className="heroTitleAccent">Form Experience</span>
            </h1>
            <p className="heroSub">
              This Demo shows a visually polished form and preview panel. No processing logic is included.
            </p>

            <form className="throttleForm">
              <label>
                Name
                <input name="name" placeholder="John Doe" />
              </label>

              <label>
                Email
                <input name="email" type="email" placeholder="john@example.com" />
              </label>

              <label>
                Message
                <textarea name="message" placeholder="Write something..." />
              </label>

              <button type="button" className="btn" onClick={throtllingCall}>
                Submit
              </button>
            </form>
          </div>

          <aside className="previewCard">
            <h2>Live Preview (UI state)</h2>
            <div className="previewItem">
              <strong>Name:</strong> John Doe
            </div>
            <div className="previewItem">
              <strong>Email:</strong> john@example.com
            </div>
            <div className="previewItem">
              <strong>Message:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
            <p className="lastUpdate">Updated: 12:34:56</p>
          </aside>
        </div>
      </section>
    </div>
  )
}
