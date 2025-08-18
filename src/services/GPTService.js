export async function getGptResponse(prompt) {
  const response = await fetch('http://13.209.77.126:8080/api/naming', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        description: "...",
        type: "...",
        language: "...",
        namingConvention: "..."
    })
  });

  if (!response.ok) {
    throw new Error('API 호출 실패');
  }

  return await response.json();
}
