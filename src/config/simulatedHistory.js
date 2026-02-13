export const simulatedHistory = [
  {
    role: 'user',
    content: 'What is context engineering in AI applications?',
  },
  {
    role: 'assistant',
    content:
      'Context engineering is the practice of carefully designing and managing the information provided to AI models to improve their outputs. It involves selecting, structuring, and optimizing the context window — the text an AI sees before generating a response.',
  },
  {
    role: 'user',
    content: 'What are the main techniques used in context engineering?',
  },
  {
    role: 'assistant',
    content:
      'The main techniques include: (1) RAG (Retrieval Augmented Generation) — fetching relevant documents dynamically; (2) Prompt engineering — structuring system and user prompts carefully; (3) Memory management — summarizing or pruning old conversation turns; (4) Tool use — letting models call functions for real data; (5) Chain-of-thought prompting — guiding step-by-step reasoning.',
  },
  {
    role: 'user',
    content: 'Why is context engineering considered a competitive advantage?',
  },
  {
    role: 'assistant',
    content:
      'Context engineering is a competitive advantage because it allows companies to get dramatically better results from the same underlying AI model without fine-tuning or retraining. By mastering what goes into the context window, developers can build more accurate, consistent, and useful AI-powered products at a fraction of the cost.',
  },
]
