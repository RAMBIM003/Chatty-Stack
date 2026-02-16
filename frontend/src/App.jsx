import React from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import ChatContainer from './components/ChatContainer';

function App() {
  return (
    <ErrorBoundary>
      <ChatContainer />
    </ErrorBoundary>
  );
}

export default App;




