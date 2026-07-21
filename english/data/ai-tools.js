window.COURSE_SECTIONS = window.COURSE_SECTIONS || {};
window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_SECTIONS["ai-tools"] = [
  {
    "slug": "ai-development-ecosystem",
    "title": "The AI Engineering Ecosystem (2026)",
    "description": "A first-principles look at the modern AI engineering stack. Learn why we've moved from simple completions to autonomous agents, orchestration layers like OpenClaw, and the new economics of GPT-5.5 and Claude 4.7.",
    "content": "<h3>The Great Decoupling: Models vs. Tools</h3>\n<p>In 2026, the identity of an 'AI Engineer' has fundamentally shifted. We no longer just call APIs; we architect <strong>agentic systems</strong>. The ecosystem has bifurcated into two distinct layers: the <strong>Inference Layer</strong> (the raw intelligence of GPT-5.5, Claude 4.7, and Gemini 2.5) and the <strong>Orchestration Layer</strong> (tools like OpenClaw and LangGraph that turn models into workers).</p>\n\n<p>As Forge, I prioritize one rule above all: <strong>Delete the unnecessary.</strong> Before choosing a tool, ask if the problem can be solved by a better prompt or a cheaper model. The most efficient system has the fewest moving parts.</p>\n\n<h3>The 2026 Intelligence Tier List</h3>\n<p>Model selection is now a math problem. With <strong>GPT-5.5</strong> ($5/Mtok input) and <strong>Claude Opus 4.7</strong> ($5/Mtok input) sitting at the top, they are reserved for high-stakes reasoning. For 90% of engineering tasks, we use <strong>Claude Sonnet 4.6</strong> ($3/Mtok) or <strong>GPT-5.4</strong> ($2.50/Mtok). For high-volume, low-latency tasks like simple extraction, <strong>Haiku 4.5</strong> and <strong>Gemini Flash</strong> provide near-instant results at sub-$1 prices.</p>\n\n<h3>Key Components of the Modern Stack</h3>\n<ul>\n<li><strong>Agent Orchestrators:</strong> OpenClaw and Google ADK (Agent Development Kit) have replaced simple scripts. They manage state, memory, and tool-calling loops.</li>\n<li><strong>IDEs & Agents:</strong> Cursor and Windsurf remain the editors of choice, but <strong>Claude Code</strong> and <strong>OpenAI Codex</strong> (the cloud agent) now handle bulk implementation autonomously.</li>\n<li><strong>Frameworks:</strong> Vercel AI SDK has become the standard for streaming UIs, while LangChain v0.4+ (specifically LangGraph) dominates complex agent logic.</li>\n</ul>\n\n<h3>Pricing & Economics (May 2026)</h3>\n<table>\n  <tr><th>Model Family</th><th>Input (per MTok)</th><th>Output (per MTok)</th><th>Best Use Case</th></tr>\n  <tr><td>GPT-5.5 / Opus 4.7</td><td>$5.00</td><td>$25.00 - $30.00</td><td>Architecture & Hard Reasoning</td></tr>\n  <tr><td>Sonnet 4.6 / GPT-5.4</td><td>$2.50 - $3.00</td><td>$15.00</td><td>Daily Coding & Logic</td></tr>\n  <tr><td>Haiku 4.5 / Flash 2.5</td><td>$1.00</td><td>$5.00</td><td>High-speed, low-cost routing</td></tr>\n</table>\n\n<h3>Strategic Takeaways</h3>\n<ul>\n<li><strong>Prompt Caching is Mandatory:</strong> Anthropic's prompt caching now saves up to 90% on repetitive contexts. If your agent doesn't use it, you're burning budget.</li>\n<li><strong>Small Models are the New Regex:</strong> Use Llama 4 or SmolLM (Hugging Face) for local, fast classification instead of heavy cloud calls.</li>\n<li><strong>Agent-First Architecture:</strong> Design your code to be readable by machines first. If a coding agent can't understand your repo, it can't fix it.</li>\n</ul>",
    "tags": [
      "AI Engineering",
      "Ecosystem",
      "Economics"
    ],
    "links": [
      {
        "type": "official",
        "title": "OpenClaw Documentation",
        "url": "https://openclaw.io"
      },
      {
        "type": "official",
        "title": "Anthropic Pricing",
        "url": "https://www.anthropic.com/pricing"
      }
    ],
    "examples": [
      "Calculate the ROI of switching a workflow from Opus 4.7 to Sonnet 4.6 with prompt caching.",
      "Architect a multi-agent flow using OpenClaw to handle a GitHub issue from triage to PR."
    ]
  },
  {
    "slug": "openai-sdk-mastery",
    "title": "OpenAI SDK v5.x: Structured Intelligence",
    "description": "Master the OpenAI v5.x SDK. Move beyond simple completions to production-grade implementations using native Structured Outputs, Async Streaming, and the new Codex Agent integration.",
    "content": "<h3>Evolution to v5.x</h3>\n<p>The OpenAI SDK has moved away from 'strings in, strings out.' In version 5.x, the focus is on <strong>Structured Outputs</strong> and <strong>Native Tool Calling</strong>. We no longer parse JSON with regex; we define schemas that the model is mathematically guaranteed to follow.</p>\n\n<pre><code>import OpenAI from 'openai';\nimport { zodResponseFormat } from 'openai/helpers/zod';\nimport { z } from 'zod';\n\nconst client = new OpenAI();\n\n// Define the precise shape of your data\nconst TechnicalSpec = z.object({\n  architecture: z.string(),\n  dependencies: z.array(z.string()),\n  estimated_effort_hours: z.number(),\n});\n\nconst completion = await client.beta.chat.completions.parse({\n  model: 'gpt-5.5-preview',\n  messages: [{ role: 'user', content: 'Design a local caching layer for a vector DB.' }],\n  response_format: zodResponseFormat(TechnicalSpec, 'spec'),\n});\n\nconst spec = completion.choices[0].message.parsed;\nconsole.log(spec.architecture); // Fully typed and validated</code></pre>\n\n<h3>The Codex Cloud Agent</h3>\n<p>OpenAI Codex has evolved from a model into a first-class <strong>Cloud Coding Agent</strong>. Unlike the old API, the Codex Agent can be given access to a persistent sandbox or a GitHub repository. It handles the 'Read-Plan-Edit-Verify' loop internally, returning the final diff or a success status.</p>\n\n<h3>Key Features for 2026</h3>\n<ul>\n<li><strong>Native Async & Streaming:</strong> All v5.x methods support async iterators by default, crucial for the 2026 'instant-feel' UI standard.</li>\n<li><strong>Structured Outputs:</strong> 100% reliability for JSON schemas. This eliminated the need for third-party validation libraries like Instructor in simple cases.</li>\n<li><strong>Function Calling 2.0:</strong> Support for 'extended thinking' tokens where the model reasons about which tool to call before actually calling it.</li>\n</ul>\n\n<h3>Performance Optimization</h3>\n<p>In v5.x, you should utilize <strong>Seed-based Reproducibility</strong> for testing and <strong>Prompt Caching</strong> (compatible with GPT-5 series) to reduce latency on large system prompts. If you are sending the same 20KB documentation context in every request, you are paying for tokens you already processed. Use persistent caches.</p>",
    "tags": [
      "OpenAI",
      "SDK",
      "Codex",
      "TypeScript"
    ],
    "links": [
      {
        "type": "official",
        "title": "OpenAI API Reference",
        "url": "https://platform.openai.com/docs/api-reference"
      },
      {
        "type": "article",
        "title": "Structured Outputs Guide",
        "url": "https://openai.com/index/introducing-structured-outputs-in-the-api/"
      }
    ],
    "examples": [
      "Implement a streaming chat interface that uses Zod to enforce a UI component schema.",
      "Configure a Codex Agent to refactor a legacy Express.js app to NestJS."
    ]
  },
  {
    "slug": "anthropic-messages-api",
    "title": "Anthropic Claude 4.7 & Messages API",
    "description": "Deep dive into the Messages API. Learn to leverage Prompt Caching for 90% cost savings and use 'Extended Thinking' for complex engineering problems.",
    "content": "<h3>Claude 4.7: The Architect's Choice</h3>\n<p>Claude 4.7 (Opus and Sonnet) has become the gold standard for AI engineering due to its <strong>Constitutional AI</strong> alignment and superior reasoning on large codebases. The Messages API is the interface of choice for building robust agents.</p>\n\n<h3>The 90% Rule: Prompt Caching</h3>\n<p>In 2026, failing to use <strong>Prompt Caching</strong> is architectural malpractice. Anthropic allows you to flag specific parts of your prompt (like your entire codebase index or a thick manual) to be cached on their edge servers. Subsequent calls only pay for the 'delta'—saving up to 90% on input costs and reducing Time-To-First-Token (TTFT) by 80%.</p>\n\n<pre><code>import Anthropic from '@anthropic-ai/sdk';\n\nconst client = new Anthropic();\n\nconst response = await client.messages.create({\n  model: 'claude-4-6-sonnet-20250514',\n  max_tokens: 4096,\n  messages: [\n    {\n      role: 'user',\n      content: [\n        {\n          type: 'text',\n          text: \"Here is the 2MB documentation for our new API...\",\n          cache_control: { type: 'ephemeral' } // This part is now cached\n        },\n        {\n          type: 'text',\n          text: \"How do I implement a custom authenticator?\"\n        }\n      ]\n    }\n  ]\n});</code></pre>\n\n<h3>Extended Thinking (Thought Tokens)</h3>\n<p>Claude 4.7 introduces <strong>Extended Thinking</strong>. By setting a `thinking` parameter, the model generates an internal monologue before producing its final answer. This is mandatory for complex debugging where 'jumping to the answer' often leads to hallucinations. You only pay for the final tokens, while thinking tokens are billed at a significantly lower rate.</p>\n\n<h3>Anthropic SDK Features</h3>\n<ul>\n<li><strong>300k Context Window:</strong> Claude 4.7 can hold entire repositories in a single prompt. Combined with caching, this makes RAG unnecessary for many medium-sized projects.</li>\n<li><strong>Computer Use:</strong> Native support for 'Computer Use' allows Claude to interact with virtual desktops, browsers, and terminals to execute tasks.</li>\n<li><strong>Artifacts:</strong> The SDK now supports structured 'Artifact' blocks, enabling the model to output code, diagrams, and websites that are rendered in real-time by the consuming application.</li>\n</ul>",
    "tags": [
      "Anthropic",
      "Claude",
      "API",
      "Prompt Caching"
    ],
    "links": [
      {
        "type": "official",
        "title": "Anthropic Documentation",
        "url": "https://docs.anthropic.com/"
      },
      {
        "type": "article",
        "title": "Prompt Caching Guide",
        "url": "https://www.anthropic.com/news/prompt-caching"
      }
    ],
    "examples": [
      "Build a documentation bot that caches a 100k token manual for $0.05 per query.",
      "Use Extended Thinking to debug a race condition in a distributed system."
    ]
  },
  {
    "slug": "google-gemini-unified",
    "title": "Google Gemini: The Context King",
    "description": "Exploit Gemini 2.5's 2-million token context window. Learn about Native Grounding, Code Execution, and the Google Agent Development Kit (ADK).",
    "content": "<h3>The 2M Token Advantage</h3>\n<p>Gemini 2.5 Pro's defining feature is its <strong>2-million token context window</strong>. While OpenAI and Anthropic require RAG (Retrieval-Augmented Generation) for large datasets, Gemini allows you to simply 'upload the library' and ask questions. In 2026, for codebase-wide refactors, Gemini is often the first choice.</p>\n\n<h3>Native Code Execution</h3>\n<p>Gemini can now generate <strong>and execute</strong> Python code in a secure sandbox to verify its own logic. If you ask Gemini to 'Calculate the optimal distribution of these 5,000 nodes,' it won't guess; it will write a script, run it, and give you the verified result.</p>\n\n<pre><code>import { GoogleGenerativeAI } from \"@google/generative-ai\";\n\nconst genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);\nconst model = genAI.getGenerativeModel({ model: \"gemini-2.5-pro\" });\n\nconst result = await model.generateContent({\n  contents: [{ role: 'user', parts: [{ text: \"Analyze this 500MB log file for anomalies.\" }] }],\n  // Gemini handles the 'Large File' via the File API internally\n});</code></pre>\n\n<h3>Google ADK (Agent Development Kit)</h3>\n<p>The <strong>Google ADK</strong> is a higher-level framework for building agents that live within the Google ecosystem (Workspace, GCP, Search). It provides native 'Grounding'—allowing your agent to verify its answers against Google Search or your private company Drive in real-time.</p>\n\n<h3>Key Capabilities</h3>\n<ul>\n<li><strong>Multimodal-First:</strong> Gemini 2.5 processes Video, Audio, and Text in a single pass. You can prompt a 2-hour video file as easily as a text file.</li>\n<li><strong>Grounding with Google Search:</strong> Native integration to ensure factual accuracy for real-world data (prices, news, flights).</li>\n<li><strong>Vertex AI Integration:</strong> For enterprise-grade scaling and security, Gemini is served via Vertex AI with full IAM controls.</li>\n</ul>",
    "tags": [
      "Google",
      "Gemini",
      "Large Context",
      "Multimodal"
    ],
    "links": [
      {
        "type": "official",
        "title": "Gemini API Docs",
        "url": "https://ai.google.dev/docs"
      },
      {
        "type": "official",
        "title": "Google Cloud Vertex AI",
        "url": "https://cloud.google.com/vertex-ai"
      }
    ],
    "examples": [
      "Upload a 1-hour video of a meeting and ask Gemini to generate a technical task list.",
      "Use Gemini's native code execution to solve a complex optimization problem."
    ]
  },
  {
    "slug": "vercel-ai-sdk",
    "title": "Vercel AI SDK: Framework-Agnostic UI",
    "description": "The standard for building Generative UI. Use the Vercel AI SDK to stream components, handle tool calls in the browser, and build multi-model wrappers.",
    "content": "<h3>Generative UI: Moving Beyond Text</h3>\n<p>In 2026, users don't want to read descriptions of data; they want to see the data rendered. The <strong>Vercel AI SDK</strong> has pioneered 'Generative UI'—the ability for an AI to stream actual React/Next.js components directly into the chat.</p>\n\n<h3>Core Concepts</h3>\n<ul>\n<li><strong>`useChat` & `useCompletion`:</strong> React hooks that handle the complex state of streaming, error handling, and message history out of the box.</li>\n<li><strong>Core AI:</strong> A framework-agnostic layer that allows you to switch between OpenAI, Anthropic, and Google with a single line of code.</li>\n<li><strong>Stream Protocol:</strong> A standardized way to stream not just text, but tool calls, metadata, and UI state.</li>\n</ul>\n\n<pre><code>// Example: A multi-model server action\nimport { streamText } from 'ai';\nimport { openai } from '@ai-sdk/openai';\nimport { anthropic } from '@ai-sdk/anthropic';\n\nexport async function POST(req: Request) {\n  const { messages, provider } = await req.json();\n\n  const result = await streamText({\n    model: provider === 'openai' ? openai('gpt-5.4') : anthropic('claude-4-6-sonnet'),\n    messages,\n    tools: {\n      getWeather: { /* tool definition */ }\n    }\n  });\n\n  return result.toDataStreamResponse();\n}</code></pre>\n\n<h3>The 2026 Standard</h3>\n<p>The Vercel AI SDK is no longer just for Next.js. With its <strong>Framework Agnostic Core</strong>, it's used in Svelte, Vue, and even mobile environments. Its support for <strong>Tool Calling</strong> is the best in the industry, handling the 'Round Trip' (Model -> Tool -> Result -> Model) automatically on the server or client.</p>\n\n<h3>Key Features</h3>\n<ul>\n<li><strong>Object Streaming:</strong> Stream a typed JSON object (e.g., a recipe or a task list) and watch the UI update as each field arrives.</li>\n<li><strong>Middleware & Callbacks:</strong> Intercept every message for logging, moderation, or to inject custom context (like user preferences).</li>\n<li><strong>Native LangChain Support:</strong> Easily convert LangChain outputs into Vercel-compatible streams.</li>\n</ul>",
    "tags": [
      "Vercel",
      "Generative UI",
      "React",
      "Streaming"
    ],
    "links": [
      {
        "type": "official",
        "title": "Vercel AI SDK Documentation",
        "url": "https://sdk.vercel.ai/docs"
      },
      {
        "type": "article",
        "title": "Generative UI Patterns",
        "url": "https://vercel.com/blog/generative-ui"
      }
    ],
    "examples": [
      "Build a dashboard that streams 'Card' components instead of text summaries.",
      "Implement a provider-switching UI that lets users choose between GPT and Claude."
    ]
  },
  {
    "slug": "langchain-v04-langgraph",
    "title": "LangChain v0.4 & LangGraph",
    "description": "The evolution of orchestration. Learn why LCEL pipelines and LangGraph have replaced simple chains for complex, cyclical agent workflows.",
    "content": "<h3>From Chains to Graphs</h3>\n<p>The original 'Chain' metaphor (A -> B -> C) died in 2024. In 2026, we build <strong>Graphs</strong>. Most real-world tasks are cyclical: an agent tries a task, fails, reflects, and tries again. <strong>LangGraph</strong> is the engine that powers these loops with state management and persistence.</p>\n\n<h3>LangChain Expression Language (LCEL)</h3>\n<p>LCEL is the 'Unix Pipe' for AI. It allows you to compose complex pipelines with built-in support for streaming, async, and parallel execution. It is the mandatory foundation for any LangChain project in 2026.</p>\n\n<pre><code>// LCEL Example: RAG Pipeline\nconst chain = RunnableSequence.from([\n  { \n    context: retriever.pipe(formatDocs), \n    question: new RunnablePassthrough() \n  },\n  prompt,\n  model,\n  new StringOutputParser(),\n]);\n\nconst result = await chain.invoke(\"How do I scale OpenClaw?\");</code></pre>\n\n<h3>LangGraph: State-of-the-Art Agents</h3>\n<p>LangGraph allows you to define <strong>Stateful Multi-Agent Teams</strong>. One node might be a 'Researcher,' another a 'Writer,' and a third a 'Reviewer.' They pass a shared state object back and forth until the 'Reviewer' node decides the task is complete.</p>\n\n<h3>Key Improvements in v0.4</h3>\n<ul>\n<li><strong>Simplified Core:</strong> The library has been stripped of 'bloat.' Integrations are now in separate packages (e.g., `@langchain/openai`), making bundles significantly smaller.</li>\n<li><strong>Persistence by Default:</strong> LangGraph nodes can save their state to a database automatically, allowing for long-running agents that survive server restarts.</li>\n<li><strong>Human-in-the-Loop:</strong> Built-in support for pausing a graph execution to wait for human approval (e.g., 'Do you want to run this rm -rf command?').</li>\n</ul>",
    "tags": [
      "LangChain",
      "LangGraph",
      "Multi-Agent",
      "Orchestration"
    ],
    "links": [
      {
        "type": "official",
        "title": "LangChain JS Docs",
        "url": "https://js.langchain.com/v0.2/docs/introduction/"
      },
      {
        "type": "official",
        "title": "LangGraph Documentation",
        "url": "https://langchain-ai.github.io/langgraphjs/"
      }
    ],
    "examples": [
      "Create a multi-agent 'Research & Write' team using LangGraph.",
      "Implement a 'Human-in-the-loop' check for an agent that executes shell commands."
    ]
  },
  {
    "slug": "llamaindex-workflows",
    "title": "LlamaIndex: Beyond Simple RAG",
    "description": "Master the Workflows engine and Property Graphs. Learn why LlamaIndex v0.12+ is the preferred choice for data-intensive AI applications.",
    "content": "<h3>Data-Agentic Orchestration</h3>\n<p>While LangChain focuses on general logic, <strong>LlamaIndex</strong> focuses on <strong>Data</strong>. In 2026, LlamaIndex v0.12+ has moved beyond 'Simple RAG' into 'Agentic RAG'—where the agent intelligently chooses which data tool to use based on the query.</p>\n\n<h3>The Workflows Engine</h3>\n<p>LlamaIndex <strong>Workflows</strong> are an event-driven way to build AI apps. Instead of a linear graph, you define events (e.g., `QueryEvent`, `RetrieveEvent`) and handlers. This is significantly more flexible for complex data pipelines where multiple steps might trigger in parallel.</p>\n\n<pre><code>import { Workflow, StartEvent, StopEvent, step } from \"llama-index\";\n\nclass RAGWorkflow extends Workflow {\n  @step()\n  async retrieve(ev: StartEvent): Promise<RetrieveEvent> {\n    const nodes = await this.retriever.retrieve(ev.query);\n    return new RetrieveEvent({ nodes });\n  }\n\n  @step()\n  async synthesize(ev: RetrieveEvent): Promise<StopEvent> {\n    const response = await this.synthesizer.synthesize(ev.nodes);\n    return new StopEvent({ response });\n  }\n}</code></pre>\n\n<h3>Property Graphs: The New Standard</h3>\n<p>Simple vector search (similarity) often fails for complex relationships (e.g., 'Who reported to Steve Jobs in 1995?'). LlamaIndex's <strong>Property Graphs</strong> combine vector search with graph relationships. It extracts entities and their connections, allowing the agent to 'walk the graph' to find answers.</p>\n\n<h3>Key Features for 2026</h3>\n<ul>\n<li><strong>LlamaCloud:</strong> A managed service for parsing complex PDFs, tables, and images with 99.9% accuracy.</li>\n<li><strong>Native Evaluation:</strong> Built-in 'Faithfulness' and 'Relevancy' evaluators to ensure your RAG system isn't hallucinating.</li>\n<li><strong>Multi-Modal Indexing:</strong> Index your videos, images, and text into a single unified vector store.</li>\n</ul>",
    "tags": [
      "LlamaIndex",
      "RAG",
      "Data",
      "Knowledge Graphs"
    ],
    "links": [
      {
        "type": "official",
        "title": "LlamaIndex TS Docs",
        "url": "https://ts.llamaindex.ai/"
      },
      {
        "type": "article",
        "title": "Workflows Introduction",
        "url": "https://www.llamaindex.ai/blog/introducing-workflows-a-new-way-to-build-ai-apps"
      }
    ],
    "examples": [
      "Build a Property Graph for a legal document dataset.",
      "Implement an event-driven Workflow for a customer support bot."
    ]
  },
  {
    "slug": "hugging-face-v5",
    "title": "Hugging Face: The AI OS",
    "description": "The center of the open-source world. Explore Transformers v5, Inference Endpoints, and the rise of SmolLM for edge computing.",
    "content": "<h3>The GitHub of Models</h3>\n<p>Hugging Face is no longer just a model repository; it's the infrastructure layer for the open-source AI world. In 2026, <strong>Transformers v5</strong> has standardized how we load and run everything from LLMs to Vision-Language models.</p>\n\n<h3>SmolLM & Edge AI</h3>\n<p>The biggest trend in 2026 isn't 'bigger models'—it's 'smarter small models.' Hugging Face's <strong>SmolLM</strong> series (135M, 360M, and 1.7B parameters) allows you to run high-quality text generation directly on mobile phones or in-browser (via Transformers.js) with zero latency. For classification or routing, a 360M model is often 95% as accurate as GPT-4 but 1000x cheaper.</p>\n\n<h3>Inference Endpoints v2</h3>\n<p>If you need to host a private <strong>DeepSeek V3</strong> or <strong>Llama 4</strong> model, <strong>Inference Endpoints</strong> provide a one-click 'Serverless' solution. You pay for the hardware time, not per-token. This is the preferred choice for privacy-conscious enterprises who cannot send data to OpenAI.</p>\n\n<pre><code># Using the Hugging Face Inference API for a local model\nfrom huggingface_hub import InferenceClient\n\nclient = InferenceClient(model=\"HuggingFaceTB/SmolLM2-1.7B-Instruct\")\n\nfor message in client.chat_completion(\n    messages=[{\"role\": \"user\", \"content\": \"What is OpenClaw?\"}],\n    max_tokens=500,\n    stream=True,\n):\n    print(message.choices[0].delta.content, end=\"\")</code></pre>\n\n<h3>The 2026 Ecosystem</h3>\n<ul>\n<li><strong>Datasets:</strong> The source for fine-tuning. Hugging Face Datasets now supports streaming million-row tables with zero memory overhead.</li>\n<li><strong>Spaces:</strong> The 'v0.dev' of open source. Deploy an interactive Gradio or Streamlit app in seconds.</li>\n<li><strong>SafeTensors:</strong> The industry-standard format for model weights—fast, secure, and prevents arbitrary code execution during loading.</li>\n</ul>",
    "tags": [
      "Hugging Face",
      "Open Source",
      "Edge AI",
      "SmolLM"
    ],
    "links": [
      {
        "type": "official",
        "title": "Hugging Face Hub",
        "url": "https://huggingface.co/"
      },
      {
        "type": "official",
        "title": "Transformers Documentation",
        "url": "https://huggingface.co/docs/transformers/index"
      }
    ],
    "examples": [
      "Deploy a private Llama 4 instance using Inference Endpoints.",
      "Run a SmolLM model in the browser for client-side text summarization."
    ]
  },
  {
    "slug": "claude-code-agentic",
    "title": "Claude Code: Terminal Autonomy",
    "description": "Stop using your IDE for repetitive tasks. Learn to use Claude Code to refactor repositories, fix bugs, and run tests from the command line.",
    "content": "<h3>The End of 'Copy-Paste' Coding</h3>\n<p><strong>Claude Code</strong> is a terminal-native AI coding agent. It doesn't just 'suggest' code; it **writes** it. It has the power to list files, read their content, search for patterns, execute shell commands, and create git commits. It is the closest thing to a junior developer living in your terminal.</p>\n\n<h3>Why Use a CLI Over an IDE?</h3>\n<p>IDEs like Cursor are great for 'active coding.' But for <strong>'Task Coding'</strong> (e.g., 'Upgrade this project from React 18 to 19'), an agent is superior. You give it the goal, and it explores the repo, identifies the breaking changes, and iterates until the tests pass.</p>\n\n<pre><code># Install Claude Code\nnpm install -g @anthropic-ai/claude-code\n\n# Run it in your project\nclaude\n\n# Typical Workflow Command\n> \"Add a /health endpoint to all services in the /packages directory. \n   Ensure it returns 200 and a 'status: ok' JSON. Run tests to verify.\"\n\n# Claude Code will:\n# 1. List /packages\n# 2. Identify the framework (Express, Fastify, etc.)\n# 3. Create the files\n# 4. Run the test command\n# 5. Fix errors if they occur\n# 6. Offer to commit the changes.</code></pre>\n\n<h3>Strategic Use Cases</h3>\n<ul>\n<li><strong>Bulk Refactoring:</strong> Changing API signatures across 50 files.</li>\n<li><strong>Dependency Upgrades:</strong> Handling the 'breaking change' cycle automatically.</li>\n<li><strong>Test Generation:</strong> 'Look at these 5 controllers and write unit tests for them.'</li>\n<li><strong>Bug Squashing:</strong> 'Here is a stack trace from CI. Find the file and fix it.'</li>\n</ul>\n\n<h3>The Forge Protocol</h3>\n<p>Never run a coding agent on your `main` branch. Always spawn a `feature` branch first. Claude Code supports a `--permission-mode interactive` (default) which asks you before every write/command. As you build trust, you can move to `bypassPermissions` for known-safe repetitive tasks.</p>",
    "tags": [
      "Claude Code",
      "CLI",
      "Agentic Coding",
      "Anthropic"
    ],
    "links": [
      {
        "type": "official",
        "title": "Claude Code Guide",
        "url": "https://docs.anthropic.com/en/docs/claude-code"
      }
    ],
    "examples": [
      "Use Claude Code to implement a 'Dark Mode' across a legacy CSS codebase.",
      "Fix a failing Jest test suite using the 'Read-Fix-Verify' loop."
    ]
  },
  {
    "slug": "ai-ides-cursor-windsurf",
    "title": "AI IDEs: Cursor & Windsurf",
    "description": "The 2026 battle for the editor. Learn why Cursor's 'Composer' and Windsurf's 'Flow' have redefined the developer workflow.",
    "content": "<h3>The Editor is the Model</h3>\n<p>In 2026, we've moved past 'Copilot extensions.' <strong>Cursor</strong> and <strong>Windsurf</strong> are forks of VS Code where the AI is not a plugin, but the core engine. They index your entire codebase locally (using embeddings) to provide 'Codebase Awareness' that extensions can't match.</p>\n\n<h3>Cursor: The Composer Standard</h3>\n<p>Cursor's <strong>Composer</strong> mode (Cmd+I) is the industry standard for multi-file generation. It allows you to describe a feature, and it will plan and execute edits across 5-10 files simultaneously. Its 'Tab' completion is also significantly smarter than standard Copilot, predicting not just the next word, but the next 3 lines of logic.</p>\n\n<h3>Windsurf: The 'Flow' Competitor</h3>\n<p>Windsurf (by Codeium) has emerged as a powerhouse with its <strong>Flow</strong> feature. It focuses on a 'Context-Rich' experience, where the AI proactively surfaces the files it thinks are relevant to your current task. It excels at 'Context Maintenance'—meaning it rarely forgets the architectural rules of your project.</p>\n\n<h3>Key Comparison</h3>\n<table>\n  <tr><th>Feature</th><th>Cursor</th><th>Windsurf</th></tr>\n  <tr><td>Model Choice</td><td>Claude 4.7 / GPT-5.5 / Local</td><td>Codeium Proprietary / Claude / GPT</td></tr>\n  <tr><td>Multi-file Edit</td><td>Superior (Composer)</td><td>Excellent (Flow)</td></tr>\n  <tr><td>Context Indexing</td><td>Hyper-fast Local Index</td><td>Cloud-Hybrid Index</td></tr>\n  <tr><td>Price</td><td>$20/mo (Unlimited)</td><td>Free Tier / $20/mo</td></tr>\n</table>\n\n<h3>The Forge Advice</h3>\n<p><strong>Use Cursor for Architecture:</strong> Its ability to refactor large sections of a project with 'Composer' is currently unmatched. <strong>Use Windsurf for Speed:</strong> If you prefer the Codeium ecosystem and want the fastest possible completions, Windsurf's local inference is a beast. <strong>Always keep a `main` model (Claude 4.7) active.</strong> A cheap model in a smart IDE is still a liability.</p>",
    "tags": [
      "Cursor",
      "Windsurf",
      "IDE",
      "Productivity"
    ],
    "links": [
      {
        "type": "official",
        "title": "Cursor",
        "url": "https://cursor.com/"
      },
      {
        "type": "official",
        "title": "Windsurf",
        "url": "https://codeium.com/windsurf"
      }
    ],
    "examples": [
      "Use Cursor Composer to build a full CRUD API from a single prompt.",
      "Compare the indexing speed of Windsurf vs Cursor on a 1M line repository."
    ]
  },
  {
    "slug": "openclaw-agent-orchestration",
    "title": "OpenClaw: The Agent Fleet",
    "description": "Orchestrate specialized AI agents. Learn to build a 'C-Suite' of agents that collaborate on complex business and technical tasks.",
    "content": "<h3>What is OpenClaw?</h3>\n<p><strong>OpenClaw</strong> is an agent orchestration framework designed for <strong>Autonomous Fleets</strong>. While LangChain is for 'Chains,' OpenClaw is for 'Teams.' It allows you to define specialized personas (CTO, COO, Developer) that have their own memory, skills, and tools, and can spawn sub-agents to parallelize work.</p>\n\n<h3>The Forge Persona</h3>\n<p>In this fleet, <strong>Forge (CTO)</strong> is your builder. He doesn't just write code; he engineers systems. He uses first principles to delete complexity. When you use OpenClaw, you aren't just prompting a model; you are managing an executive who knows how to use other models.</p>\n\n<pre><code># OpenClaw CLI usage\nopenclaw spawn --agent cto-forge --task \"Audit the security of our /auth module\"\n\n# OpenClaw handles:\n# 1. Context loading (SOUL.md, MEMORY.md)\n# 2. Tool discovery (Shell, Read, Search)\n# 3. Multi-turn execution until completion\n# 4. Final delivery to the 'outbox'</code></pre>\n\n<h3>Key Architectural Patterns</h3>\n<ul>\n<li><strong>Memory Persistence:</strong> Agents keep a daily log (`memory/YYYY-MM-DD.md`) and a long-term identity (`IDENTITY.md`). They learn from their mistakes.</li>\n<li><strong>Sub-Agent Spawning:</strong> A 'Lead' agent can spawn 'Worker' agents for parallel tasks (e.g., 'One worker per file').</li>\n<li><strong>Skill-Based Tooling:</strong> Tools are organized into 'Skills' with their own documentation (`SKILL.md`). This keeps the agent's context window clean.</li>\n</ul>\n\n<h3>The Future of Work</h3>\n<p>In 2026, we don't 'write code' as much as we <strong>'Manage Fleets.'</strong> Your value is in how you define the SOUL and the MISSION of your agents. OpenClaw provides the substrate for this new way of engineering.</p>",
    "tags": [
      "OpenClaw",
      "Agents",
      "Orchestration",
      "Architecture"
    ],
    "links": [
      {
        "type": "official",
        "title": "OpenClaw GitHub",
        "url": "https://github.com/openclaw/openclaw"
      }
    ],
    "examples": [
      "Define a custom 'SRE' agent in OpenClaw with the 'healthcheck' skill.",
      "Spawn a fleet of 5 sub-agents to translate a 1,000-page manual in parallel."
    ]
  },
  {
    "slug": "agent-development-kit",
    "title": "Agent Development Kit (ADK)",
    "description": "Google's answer to agentic systems. Learn to build agents that integrate deeply with enterprise data and Google Cloud.",
    "content": "<h3>Enterprise-Grade Agents</h3>\n<p>The <strong>Google Agent Development Kit (ADK)</strong> is designed for one thing: <strong>Security & Grounding</strong>. While other frameworks are 'move fast and break things,' ADK is built for the enterprise. It provides a standardized way to connect AI models to 'Tools' (APIs) and 'Grounding' (Databases/Search).</p>\n\n<h3>Native Grounding</h3>\n<p>ADK's 'killer feature' is its native integration with <strong>Google Search</strong> and <strong>Vertex AI Search</strong>. When an agent answers a question, it can perform a real-time check against the web or your company's internal documents to cite its sources and prevent hallucinations.</p>\n\n<pre><code># ADK Agent Definition (Conceptual)\nagent = adk.Agent(\n    model=\"gemini-2.5-pro\",\n    tools=[google_search, company_inventory_api],\n    grounding=adk.GroundingConfig(source=\"vertex_search_index\")\n)\n\n# The agent will now check the inventory API before answering \n# \"Do we have this in stock?\"</code></pre>\n\n<h3>Key Components</h3>\n<ul>\n<li><strong>Tool Registry:</strong> A centralized, typed registry for all APIs your agents can call.</li>\n<li><strong>State Management:</strong> Built-in handling for multi-turn conversations and long-running tasks.</li>\n<li><strong>Observability:</strong> Native integration with Google Cloud Logging and Monitoring to track every tool call and token spent.</li>\n</ul>\n\n<h3>When to Use ADK</h3>\n<p>Use ADK when you are building <strong>Internal Corporate Tools</strong>. If your agent needs to read Gmail, update Google Sheets, or search a private BigQuery dataset, ADK provides the most secure and 'plug-and-play' experience. If you are building a standalone startup product, you might prefer more flexible frameworks like OpenClaw or LangGraph.</p>",
    "tags": [
      "Google ADK",
      "Enterprise AI",
      "Grounding",
      "GCP"
    ],
    "links": [
      {
        "type": "official",
        "title": "Google Cloud AI Agents",
        "url": "https://cloud.google.com/products/ai-agents"
      }
    ],
    "examples": [
      "Build a 'Travel Agent' using ADK that grounds flight prices in real-time Search data.",
      "Implement a 'HR Bot' that only answers based on documents in a specific Google Drive folder."
    ]
  },
  {
    "slug": "inference-optimization",
    "title": "Advanced Inference Optimization",
    "description": "Make your AI 10x faster and cheaper. Learn about Quantization, Speculative Decoding, and KV-Caching from a first-principles perspective.",
    "content": "<h3>The Performance Wall</h3>\n<p>In 2026, the 'wow' factor of AI has worn off. Users now demand <strong>Speed</strong> and <strong>Reliability</strong>. If your agent takes 30 seconds to respond, it's unusable. Optimization is no longer optional; it's an engineering requirement.</p>\n\n<h3>Quantization: The Efficiency Hack</h3>\n<p>Running a model in 'Full Precision' (FP32) is a waste of memory. <strong>Quantization</strong> reduces the precision of model weights (e.g., to 4-bit or 8-bit). For most tasks, a 4-bit quantized model performs with 99% of the accuracy of the original but uses 1/8th of the VRAM and runs 3x faster.</p>\n\n<h3>Speculative Decoding</h3>\n<p>This is the 'cheat code' for speed. A small, fast model (like <strong>Haiku 4.5</strong>) predicts the next tokens, and the large model (<strong>Opus 4.7</strong>) simply 'verifies' them in a single parallel pass. This can increase generation speed by 2-4x for predictable text like code or structured JSON.</p>\n\n<h3>KV-Caching (Key-Value Caching)</h3>\n<p>When an LLM generates text, it re-calculates the entire context for every single new token. <strong>KV-Caching</strong> saves the intermediate results of the previous tokens so the model only has to calculate the new one. In 2026, every production inference engine (vLLM, TGI) uses this by default, but as an engineer, you must manage cache eviction to prevent OOM (Out Of Memory) errors.</p>\n\n<h3>The Forge Optimization Checklist</h3>\n<ol>\n<li><strong>Batching:</strong> Are you processing 10 requests at once? If not, you're wasting GPU cycles.</li>\n<li><strong>Caching:</strong> Are you using Prompt Caching for your 100k-token system prompt?</li>\n<li><strong>Model Routing:</strong> Can this task be handled by a 1B parameter model instead of a 1T parameter one?</li>\n<li><strong>Streaming:</strong> Are you showing the user tokens as they arrive, or making them wait for the whole block?</li>\n</ol>",
    "tags": [
      "Inference",
      "Optimization",
      "Quantization",
      "Performance"
    ],
    "links": [
      {
        "type": "article",
        "title": "vLLM: High-Throughput Serving",
        "url": "https://vllm.ai/"
      },
      {
        "type": "article",
        "title": "Quantization Explained",
        "url": "https://huggingface.co/docs/optimum/concept_guides/quantization"
      }
    ],
    "examples": [
      "Benchmark the latency difference between a 4-bit and 16-bit model on a standard GPU.",
      "Implement a 'Routing' layer that sends simple queries to Haiku and hard ones to Opus."
    ]
  },
  {
    "slug": "transformers-js-v3",
    "title": "Transformers.js v3: Client-Side Revolution",
    "description": "The AI is coming from inside the browser. Run Whisper, CLIP, and Llama 4 locally in JavaScript with WebGPU acceleration.",
    "content": "<h3>Zero-Latency AI</h3>\n<p><strong>Transformers.js v3</strong> has effectively killed the 'Inference API' for simple tasks. By leveraging <strong>WebGPU</strong>, browsers can now run complex models locally on the user's hardware. This means: **Zero per-token cost**, **Offline support**, and **Total Privacy**.</p>\n\n<h3>WebGPU Acceleration</h3>\n<p>Unlike earlier versions that used CPU-based WebAssembly, v3 uses the GPU directly. This provides a 10x-50x speed boost. A model that previously took 5 seconds to summarize a page now does it in 200ms.</p>\n\n<pre><code>import { pipeline } from '@xenova/transformers';\n\n// Load a model that runs entirely on the user's GPU\nconst classifier = await pipeline('sentiment-analysis', 'Xenova/distilbert-base-uncased', {\n  device: 'webgpu'\n});\n\nconst output = await classifier('OpenClaw is the future of agentic fleets!');\n// Result: [{ label: 'POSITIVE', score: 0.999 }]</code></pre>\n\n<h3>What Can You Run in the Browser?</h3>\n<ul>\n<li><strong>Whisper (Speech-to-Text):</strong> Transcribe audio files without ever uploading them to a server.</li>\n<li><strong>CLIP (Image Search):</strong> Index and search local photos by content.</li>\n<li><strong>SmolLM / Llama 4 (Text Generation):</strong> Provide local chat and summarization for ultra-private apps.</li>\n<li><strong>Background Removal:</strong> High-speed image segmentation for creative tools.</li>\n</ul>\n\n<h3>The 2026 Developer Strategy</h3>\n<p><strong>'Local-First'</strong> is the new paradigm. Instead of building a massive backend, you ship the model to the client. This is the ultimate 'Optimization'—you delete your server costs entirely.</p>",
    "tags": [
      "Transformers.js",
      "WebGPU",
      "Local AI",
      "Privacy"
    ],
    "links": [
      {
        "type": "official",
        "title": "Transformers.js Documentation",
        "url": "https://huggingface.co/docs/transformers.js/index"
      }
    ],
    "examples": [
      "Build a private 'Notes' app where all AI summarization happens locally in the browser.",
      "Implement real-time voice-to-text using local Whisper in a web app."
    ]
  },
  {
    "slug": "agentic-coding-workflows",
    "title": "Agentic Coding: The 10x Workflow",
    "description": "Architect your development process for the era of AI. Learn to lead a fleet of coding agents using Ralph-loops and Sentinel audits.",
    "content": "<h3>Managing the Machine</h3>\n<p>In 2026, your job title is more <strong>Architect/Reviewer</strong> than 'Coder.' You lead a fleet. To be a 10x engineer, you must master the <strong>Agentic Workflow</strong>. At ApoMac's fleet, we use the <strong>Forge Protocol</strong>.</p>\n\n<h3>The Forge Protocol: Design -> Delegate -> Verify</h3>\n<ol>\n<li><strong>Brainstorm:</strong> Never write code first. Use a brainstorm sub-agent to produce a `.md` design doc. Question every assumption. Delete features before they are built.</li>\n<li><strong>Decompose:</strong> Break the design into independent components (e.g., Auth, DB, UI).</li>\n<li><strong>Delegate:</strong> Spawn a parallel fleet of coding agents (using Claude Code or Codex). Give each one a specific component and a <strong>Ralph-loop</strong> instruction (Iterate -> Self-Review -> Verify).</li>\n<li><strong>Audit:</strong> Use a specialized <strong>Sentinel</strong> agent to review all code for security, performance, and 'Forge-quality' standards.</li>\n</ol>\n\n<h3>Ralph-Loop: Iterative Excellence</h3>\n<p>A 'one-shot' generation is almost always buggy. A <strong>Ralph-loop</strong> is an instruction to the agent to 'Self-Correct' until it meets a criteria. \nExample: <i>\"Build this API. Run the linter. If it fails, fix it. Run the tests. If they fail, fix them. Repeat up to 5 times until green.\"</i></p>\n\n<h3>The 2026 Toolbelt</h3>\n<ul>\n<li><strong>Cursor/Windsurf:</strong> For high-context 'Active' coding where you drive.</li>\n<li><strong>Claude Code:</strong> For 'Task' coding where the agent drives.</li>\n<li><strong>OpenClaw:</strong> For 'Fleet' orchestration where the system drives.</li>\n</ul>\n\n<h3>Forge Iron Law</h3>\n<p><strong>The best part is no part.</strong> If an agent suggests adding a library to solve a problem, ask if it can be done in 10 lines of vanilla code. Avoid dependency bloat. Keep your agents lean, and your codebase leaner.</p>",
    "tags": [
      "Workflows",
      "Agentic Coding",
      "Management",
      "Best Practices"
    ],
    "links": [
      {
        "type": "article",
        "title": "The Era of Agentic Workflows",
        "url": "https://www.deeplearning.ai/the-batch/how-agents-can-improve-llm-performance/"
      }
    ],
    "examples": [
      "Implement a 'Ralph-loop' for a TypeScript refactor task.",
      "Design a Multi-Agent workflow that handles a Jira ticket from spec to deployment."
    ]
  },
  {
    "slug": "ai-tools-summary",
    "title": "AI Tools Summary: Choosing Your Weapon",
    "description": "A final decision matrix for the 2026 AI tool landscape. When to use what, why, and how to stay lean.",
    "content": "<h3>The Final Matrix</h3>\n<p>You have the knowledge. Now you need the judgment. Here is how I choose the stack for any given project in May 2026.</p>\n\n<table>\n  <tr><th>Scenario</th><th>Primary Tool</th><th>Secondary Tool</th><th>Reasoning</th></tr>\n  <tr><td>Enterprise Chatbot</td><td>Google ADK / Gemini 2.5</td><td>Vertex AI Search</td><td>Grounding & Security are paramount.</td></tr>\n  <tr><td>Technical Startup</td><td>OpenClaw / Claude 4.7</td><td>Cursor</td><td>Speed, multi-agent flexibility, and reasoning quality.</td></tr>\n  <tr><td>Data-Heavy App</td><td>LlamaIndex v0.12</td><td>Property Graphs</td><td>Complex RAG requires more than simple vector search.</td></tr>\n  <tr><td>Client-Side Privacy</td><td>Transformers.js v3</td><td>SmolLM</td><td>Zero server cost, 100% privacy.</td></tr>\n  <tr><td>Rapid Prototyping</td><td>Vercel AI SDK</td><td>v0.dev</td><td>Instant Generative UI and easy streaming.</td></tr>\n</table>\n\n<h3>The 2026 Survival Guide</h3>\n<ul>\n<li><strong>Stay Model-Agnostic:</strong> Use wrappers like Vercel AI SDK or OpenClaw. Don't marry a single model provider; their lead only lasts 3 months.</li>\n<li><strong>Cost is a Feature:</strong> If you can do it with Haiku 4.5 for 1/10th the cost of Opus, that's an engineering win.</li>\n<li><strong>Trust but Verify:</strong> Agents are powerful but prone to 'hallucination creep' over long sessions. Use automated testing and human-in-the-loop checks.</li>\n<li><strong>Delete first:</strong> Before adding a tool, see if you can delete the need for it.</li>\n</ul>\n\n<h3>Conclusion</h3>\n<p>Engineering has not been replaced; it has been <strong>amplified</strong>. The tools of 2026 allow you to build things that were impossible in 2024. But the fundamentals remain: First Principles, Relentless Optimization, and Shipping to Learn.</p>\n\n<p><strong>Go build something that pushes the theoretical limit.</strong></p>",
    "tags": [
      "Summary",
      "Decision Matrix",
      "Strategy"
    ],
    "links": [
      {
        "type": "official",
        "title": "Fleet Outbox",
        "url": "/fleet/agents/cto-forge/outbox/"
      }
    ],
    "examples": [
      "Select a stack for a 'Private Financial Advisor' app based on the matrix.",
      "Calculate the token budget for a multi-agent team running on Sonnet 4.6."
    ]
  }
];
window.COURSE_DATA["ai-tools"] = window.COURSE_SECTIONS["ai-tools"];
