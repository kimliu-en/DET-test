export async function evaluateWithAI({ prompt, essay, apiKey }) {
  const systemPrompt = `You are a professional English tutor evaluating writing for the Duolingo English Test. Evaluate grammar, complexity, vocabulary, task relevance, and structure. Give specific sentence-level feedback and a sample revised version.`;

  const userPrompt = `
Prompt: ${prompt}

Essay:
${essay}

Please return:
1. Estimated DET score range (e.g., 90–100)
2. Grammatical Accuracy feedback
3. Grammatical Complexity feedback
4. Lexical Sophistication feedback
5. Task Relevance feedback
6. Length & Development feedback
7. Sentence-by-sentence correction and reasoning
8. Sample Rewritten High-Scoring Version
`;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.4
    })
  });

  const json = await res.json();
  return json.choices?.[0]?.message?.content || 'Error generating feedback.';
}