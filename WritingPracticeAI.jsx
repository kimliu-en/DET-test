import React, { useState, useEffect } from 'react';
import { evaluateWithAI } from './api/openai.js';

const prompts = [
  "Do you agree or disagree with the idea that success is mostly determined by hard work rather than talent? Explain your answer.",
  "Some people think it's better to live in a big city, while others prefer the countryside. Which do you prefer and why?",
  "Describe a memorable moment when you achieved a personal goal. Why was it important and how did it make you feel?",
  "Describe a person who has influenced your thinking. How have they shaped your views or behavior?",
  "Technology is becoming more present in classrooms. Do you think this is a good or bad development? Support your opinion.",
  "Many people feel stress in their daily lives. What are some effective ways to reduce stress, and why do they work?"
];

export default function WritingPracticeAI() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [timeLeft, setTimeLeft] = useState(300);
  const [submitted, setSubmitted] = useState(false);
  const [evaluation, setEvaluation] = useState("");
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  }, []);

  useEffect(() => {
    if (timeLeft <= 0 && !submitted) handleSubmit();
    if (submitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, submitted]);

  const handleSubmit = async () => {
    if (submitted || !apiKey) return;
    setSubmitted(true);
    const result = await evaluateWithAI({ prompt, essay: response, apiKey });
    setEvaluation(result);
  };

  const restartPractice = () => {
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
    setResponse("");
    setTimeLeft(300);
    setSubmitted(false);
    setEvaluation("");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded-xl shadow-lg bg-white">
      <h1 className="text-2xl font-bold mb-4">DET AI Writing Trainer</h1>
      <label className="block text-sm text-gray-700 mb-2">
        OpenAI API Key:
        <input
          type="password"
          className="w-full mt-1 p-2 border rounded mb-4"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
      </label>

      <div className="bg-gray-100 p-4 rounded mb-4">
        <p>{prompt}</p>
      </div>

      <textarea
        className="w-full h-40 p-3 border rounded mb-4"
        value={response}
        onChange={(e) => setResponse(e.target.value)}
        disabled={submitted || timeLeft === 0}
        placeholder="Type your response here..."
      />

      <div className="flex justify-between items-center mb-4">
        <span className="text-gray-600">
          Time left: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
        </span>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={handleSubmit}
          disabled={submitted || timeLeft === 0}
        >
          Submit
        </button>
      </div>

      {submitted && evaluation && (
        <div className="bg-green-50 p-4 border rounded whitespace-pre-wrap">
          <h2 className="text-lg font-semibold mb-2">AI Evaluation</h2>
          <p>{evaluation}</p>
          <button
            onClick={restartPractice}
            className="mt-4 bg-gray-200 hover:bg-gray-300 text-sm px-3 py-1 rounded"
          >
            Try Another Prompt
          </button>
        </div>
      )}
    </div>
  );
}