import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import ChatMessagesArea from './layout/chatMessagesArea/ChatMessagesArea';
import exampleResponses from '../example_responses.json';
import { SETSELECTSESSION, SETCHATSESSIONS } from '../slices/chatSessions';

const TestToolCallsPage = () => {
  const dispatch = useDispatch();
  const [selectedExample, setSelectedExample] = useState('all');

  // Filter messages based on selection
  const getFilteredMessages = () => {
    if (selectedExample === 'all') {
      return exampleResponses.example_responses;
    } else if (selectedExample === 'tool_calls') {
      return exampleResponses.example_responses.filter(msg => msg.type === 'tool_call');
    } else if (selectedExample === 'text') {
      return exampleResponses.example_responses.filter(msg => msg.type === 'text');
    } else if (selectedExample === 'weather') {
      // Get the weather conversation
      const weatherQuery = exampleResponses.example_responses.find(msg => 
        msg.role === 'user' && msg.content?.includes('weather')
      );
      const weatherIndex = exampleResponses.example_responses.indexOf(weatherQuery);
      return exampleResponses.example_responses.slice(weatherIndex, weatherIndex + 3);
    } else if (selectedExample === 'translation') {
      // Get the translation conversation
      const translationQuery = exampleResponses.example_responses.find(msg => 
        msg.role === 'user' && msg.content?.includes('translate')
      );
      const translationIndex = exampleResponses.example_responses.indexOf(translationQuery);
      return exampleResponses.example_responses.slice(translationIndex, translationIndex + 3);
    } else if (selectedExample === 'stock') {
      // Get the stock price conversation
      const stockQuery = exampleResponses.example_responses.find(msg => 
        msg.role === 'user' && msg.content?.includes('stock price')
      );
      const stockIndex = exampleResponses.example_responses.indexOf(stockQuery);
      return exampleResponses.example_responses.slice(stockIndex, stockIndex + 4);
    } else if (selectedExample === 'calculator') {
      // Get the calculator conversation
      const calcQuery = exampleResponses.example_responses.find(msg => 
        msg.role === 'user' && msg.content?.includes('Calculate')
      );
      const calcIndex = exampleResponses.example_responses.indexOf(calcQuery);
      return exampleResponses.example_responses.slice(calcIndex, calcIndex + 3);
    } else if (selectedExample === 'email') {
      // Get the email conversation
      const emailQuery = exampleResponses.example_responses.find(msg => 
        msg.role === 'user' && msg.content?.includes('email')
      );
      const emailIndex = exampleResponses.example_responses.indexOf(emailQuery);
      return exampleResponses.example_responses.slice(emailIndex, emailIndex + 5);
    } else if (selectedExample === 'image') {
      // Get the image analysis conversation
      const imageQuery = exampleResponses.example_responses.find(msg => 
        msg.role === 'user' && msg.content?.includes('image')
      );
      const imageIndex = exampleResponses.example_responses.indexOf(imageQuery);
      return exampleResponses.example_responses.slice(imageIndex, imageIndex + 3);
    }
    return [];
  };

  useEffect(() => {
    // Set up mock chat session with example messages
    dispatch(SETSELECTSESSION({"messages": getFilteredMessages()}));
  }, [dispatch, selectedExample]);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Tool Calls UI Test</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="example-select">Select example: </label>
        <select 
          id="example-select"
          value={selectedExample}
          onChange={(e) => setSelectedExample(e.target.value)}
          style={{ padding: '8px', marginLeft: '10px' }}
        >
          <option value="all">All Messages</option>
          <option value="tool_calls">All Tool Calls</option>
          <option value="text">Text Messages Only</option>
          <option value="weather">Weather Conversation</option>
          <option value="translation">Translation Conversation</option>
          <option value="stock">Stock Price Conversation</option>
          <option value="calculator">Calculator Conversation</option>
          <option value="email">Email Conversation</option>
          <option value="image">Image Analysis Conversation</option>
        </select>
      </div>
      
      <div style={{ 
        border: '1px solid #ccc', 
        borderRadius: '8px', 
        height: '600px',
        overflow: 'auto',
        backgroundColor: '#f9f9f9'
      }}>
        <ChatMessagesArea />
      </div>
    </div>
  );
};

export default TestToolCallsPage;
