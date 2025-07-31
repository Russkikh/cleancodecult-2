import React from 'react';
import MatrixBackground from './components/MatrixBackground';
import Content from './components/Content';

function App() {
  return (
    <div className="App">
      <MatrixBackground />
      <main>
        <Content />
      </main>
    </div>
  );
}

export default App;