import React, { useState } from 'react';
import './PromptForm.css';

const PromptForm = () => {
  const [description, setDescription] = useState('');
  const [type, setType] = useState('variable');
  const [language, setLanguage] = useState('Java');
  const [namingConvention, setNamingConvention] = useState('camelCase');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const requestBody = {
      description,
      type,
      language,
      namingConvention,
    };

    try {
      const response = await fetch('http://13.209.77.126:8080/api/naming', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error('API 호출 실패');
      }

      const data = await response.json();
      setResult(data.result || data); // 백엔드 반환 형식에 맞게 조정
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: 'auto' }}>
      <div>
        <label>
          설명 (description):
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            required
          />
        </label>
      </div>

      <div>
        <label>
          타입 (type):
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="variable">변수 (variable)</option>
            <option value="function">함수 (function)</option>
            <option value="class">클래스 (class)</option>
          </select>
        </label>
      </div>

      <div>
        <label>
          언어 (language):
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="Java">Java</option>
            <option value="Python">Python</option>
            <option value="JavaScript">JavaScript</option>
            {/* 필요에 따라 옵션 추가 */}
          </select>
        </label>
      </div>

      <div>
        <label>
          네이밍 컨벤션 (namingConvention):
          <select
            value={namingConvention}
            onChange={(e) => setNamingConvention(e.target.value)}
          >
            <option value="camelCase">camelCase</option>
            <option value="PascalCase">PascalCase</option>
            <option value="snake_case">snake_case</option>
          </select>
        </label>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? '생성 중...' : '이름 생성'}
      </button>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {result && (
        <div>
          <h3>추천 이름:</h3>
          <p>{result.suggestedName || JSON.stringify(result)}</p>
        </div>
      )}
    </form>
  );
};

export default PromptForm;
