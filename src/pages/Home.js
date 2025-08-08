import React, { useState } from 'react';
import PromptForm from '../components/PromptForm';
import { getGptResponse } from '../services/GPTService';
import './Home.css';

function Home() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePromptSubmit = async (prompt) => {
    setLoading(true);
    try {
      const answer = await getGptResponse(prompt);
      setResult(answer);
    } catch (error) {
      setResult('에러 발생: ' + error.message);
    }
    setLoading(false);
  };

    return (
        <div className="container">
        <h1 className="title">코드 네이밍 서비스</h1>
        <PromptForm onSubmit={handlePromptSubmit} />
        {loading && <p className="loading">로딩 중...</p>}
        {result && (
            <p className="result">
            <strong>응답:</strong> {result}
            </p>
        )}
        </div>
    );
}

export default Home;
