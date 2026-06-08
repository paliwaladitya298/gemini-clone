import React, { useState } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { URL } from '../../content/content';

const Main = () => {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const payload = {
    contents: [{
      parts: [{ text: question }]
    }]
  };

  const askQuestion = async () => {
    if (!question.trim()) {
      setError('Please enter a question');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setResult(data.candidates?.[0]?.content?.parts?.[0]?.text);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError(err.message || 'Failed to get response from Gemini');
    } finally {
      setIsLoading(false);
    }
  };

  const resetConversation = () => {
    setQuestion('');
    setResult(null);
    setError(null);
  };

  return (
    <div className='main'>
      <div className='nav'>
        <p>Gemini</p>
        <img src={assets.user_icon} alt="User" />
      </div>

      <div className="main-container">
        <div className="greet">
          <p><span>Hello, Dev.</span></p>
          <p>How can I help you today?</p>
        </div>

        {result ? (
          <div className="response-container">
            <div className="response">
              <p>{result}</p>
            </div>
            <button onClick={resetConversation} className="new-chat-btn">
              New Chat
            </button>
          </div>
        ) : (
          <div className="cards">
            <div className="card" onClick={() => setQuestion("Suggest beautiful places to see on an upcoming road trip")}>
              <p>Suggest beautiful places to see on an upcoming road trip</p>
              <img src={assets.compass_icon} alt="Compass" />
            </div>

            <div className="card" onClick={() => setQuestion("Briefly summarize this concept: urban planning")}>
              <p>Briefly summarize this concept: urban planning</p>
              <img src={assets.bulb_icon} alt="Bulb" />
            </div>

            <div className="card" onClick={() => setQuestion("Brainstorm team bonding activities for our work retreat")}>
              <p>Brainstorm team bonding activities for our work retreat</p>
              <img src={assets.message_icon} alt="Message" />
            </div>

            <div className="card" onClick={() => setQuestion("Improve the readability of the following code")}>
              <p>Improve the readability of the following code</p>
              <img src={assets.code_icon} alt="Code" />
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder='Enter a prompt here'
              onKeyPress={(e) => e.key === 'Enter' && askQuestion()}
              disabled={isLoading}
            />
            <div>
              <img src={assets.gallery_icon} alt="Gallery" />
              <img src={assets.mic_icon} alt="Microphone" />
              <img 
                onClick={askQuestion} 
                src={assets.send_icon} 
                alt="Send" 
                style={{ 
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.7 : 1
                }}
              />
            </div>
          </div>
          
          {isLoading && <p className="loading">Gemini is thinking...</p>}
          {error && <p className="error">{error}</p>}
          
          <p className='bottom-info'>
            Gemini may display inaccurate info, including about people. Double-check its responses.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;

