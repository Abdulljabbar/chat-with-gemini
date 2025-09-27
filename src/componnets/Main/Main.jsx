import React from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
import { useContext } from 'react'
import { Context } from '../../context/Context'


function Main() {
  const { onSent, recentPrompts, showResult, loading, resultData, setInput, input } = useContext(Context)
  return (
    <div
      className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>
      <div className="main-container">
        {!showResult ?
          <>
            <div className="greet">
              <p><span>Hello, Jabbar.</span></p>
              <p>How can I help you today? </p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Suggest beautiful palces to see an upcoming road trip! </p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Skardu – Where mountains whisper to the sky.! </p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Hunza – A valley carved by dreams and glaciers.! </p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Kund Malir – The sea meets silence on golden sands.! </p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </> : <div className='result'>
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompts}</p>
            </div>
            <div className="result-data">

              <img src={assets.gemini_icon} alt="" />
              {loading ? <div className='loader'>
                <hr />
                <hr />
                <hr />
              </div> : <p dangerouslySetInnerHTML={{ __html: resultData }}></p>}

            </div>
          </div>}

        <div className="main-bottom">
          <div className="search-box">
            <input type="text"
              onChange={(e) => setInput(e.target.value)}
              value={input}
              placeholder='Enter propmt here.' />
            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              {input ? <img
                onClick={() => onSent(input)}
                src={assets.send_icon} alt="" /> : null}
            </div>
          </div>
          <p className="bottom-info">
            Geminis are versatile, comfortable being both introverts and extroverts. They are quick to adapt to the energy.
          </p>

        </div>
      </div>


    </div>
  )
}

export default Main