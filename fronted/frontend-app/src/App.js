import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [missatge, setMissatge] = useState('');

  const provarBackend = async () => {
    const res = await axios.get('http://localhost:3000/premium');
    setMissatge(res.data);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial' }}>
      <h1>GeoHist Academy</h1>
      <p>Aplicació educativa de Geografia i Història</p>

      <button onClick={provarBackend}>
        Provar connexió amb el backend
      </button>

      <p>{missatge}</p>
    </div>
  );
}

export default App;
