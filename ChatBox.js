import { useState } from 'react';

export default function ChatBox() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    if (!message) return;
    setChat([...chat, { user: message }]);
    setMessage('');
    setChat(prev => [...prev, { user: message }, { bot: "Halo! Aku Aitiara." }]);
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        {chat.map((c, i) => (
          <div key={i}>
            {c.user && <p><b>Kamu:</b> {c.user}</p>}
            {c.bot && <p><b>Aitiara:</b> {c.bot}</p>}
          </div>
        ))}
      </div>
      <input 
        type="text" 
        value={message} 
        onChange={e => setMessage(e.target.value)} 
        placeholder="Ketik pesan..." 
      />
      <button onClick={sendMessage}>Kirim</button>
    </div>
  );
}
