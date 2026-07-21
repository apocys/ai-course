window.COURSE_SECTIONS = window.COURSE_SECTIONS || {};
window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_SECTIONS["foundations"] = [
  {
    "slug": "introduction",
    "title": "Introduction to AI Engineering (2026)",
    "description": "The transition from deterministic software to probabilistic AI systems. Why AI Engineering is the defining discipline of the 2020s.",
    "content": "<h3>Welcome to the Age of the AI Engineer</h3>\n<p>In 2023, we were amazed that a chatbot could write a poem. In 2026, we are building autonomous systems that manage entire supply chains, conduct scientific research, and write their own software. This shift marks the transition from the 'Generative AI Hype' to the <strong>'Agentic Era'</strong>. As an AI Engineer, you aren't just a coder; you are an architect of intelligence.</p>\n\n<p>Traditional software engineering is <strong>deterministic</strong>. If you write <code>if (x > 5)</code>, the behavior is predictable 100% of the time. AI Engineering is <strong>probabilistic</strong>. You are working with Large Language Models (LLMs) and Large Multimodal Models (LMMs) that offer 'reasoning as a service'. This requires a fundamental shift in how we build, test, and deploy software.</p>\n\n<p>By 2026, the cost of 'raw intelligence' has dropped by 99%. GPT-5.5-mini is essentially free, while frontier models like Claude 4.7 Opus provide reasoning capabilities that rival PhD students in specific domains. The bottleneck is no longer the model itself, but how we <strong>integrate</strong> it into production systems without it 'hallucinating' or leaking data. That is the mission of the AI Engineer.</p>\n\n<h3>What you will learn</h3>\n<ul>\n<li>The 2026 AI Landscape: Understanding the hierarchy of GPT-5.5, Claude 4.7, and Llama 4.</li>\n<li>The AI Stack: From silicon (H100s/B200s) to agents and user interfaces.</li>\n<li>Composition over Creation: Why the best AI Engineers don't train models; they orchestrate them.</li>\n<li>Evaluating Intelligence: How to measure performance in a world where there is no 'correct' answer.</li>\n<li>The Career Path: Why AI Engineering is projected to be the most in-demand role for the next decade.</li>\n</ul>\n\n<h3>The AI Stack in 2026</h3>\n<p>To understand your role, you must understand the stack. It has four layers:</p>\n<ol>\n<li><strong>Compute & Infrastructure:</strong> The hardware layer (NVIDIA Blackwell, TPU v6) where training happens. This is the 'Power Plant'.</li>\n<li><strong>Foundation Models:</strong> The 'Brains' (GPT-5.5, Claude 4.7 Opus). These provide raw reasoning. We treat these as 'Black Boxes' with APIs.</li>\n<li><strong>Orchestration Layer:</strong> This is where you live. Tools like LangChain, Vercel AI SDK, and LlamaIndex that connect brains to data, tools, and memory.</li>\n<li><strong>Application Layer:</strong> The end-user interface. In 2026, this is rarely a simple chat box; it's a proactive agent that lives in your OS or browser.</li>\n</ol>\n\n<h3>Code: Your First 2026 AI Interaction</h3>\n<p>In 2026, we use 'System Prompts' and 'Context Caching' as standard. Here is a modern implementation using the Vercel AI SDK (TypeScript) with a 2026-tier model. This code demonstrates the <strong>'Object-Oriented Intelligence'</strong> pattern.</p>\n\n<pre><code>import { generateText } from 'ai';\nimport { openai } from '@ai-sdk/openai'; // GPT-5.5 support\n\nconst { text } = await generateText({\n  model: openai('gpt-5.5-pro'),\n  system: `You are a Senior AI Architect at ApoMac. \n           Your goal is to explain the 'Agentic Loop' using first principles. \n           Keep it technical but accessible.`,\n  prompt: 'Explain why we have moved from Chat to Agents in 2026.',\n  experimental_telemetry: { isEnabled: true }, // Standard monitoring for 2026\n});\n\nconsole.log(text);</code></pre>\n\n<p>In this example, notice that we aren't just sending a string. We are using a <strong>System Prompt</strong> to define the persona. In 2026, models like GPT-5.5 have 'internal reasoning tokens' (System 2 thinking), which allow them to think before they speak. This results in much higher quality for complex architectural questions.</p>\n\n<h3>Key takeaways</h3>\n<ul>\n<li>AI Engineering is about <strong>applying</strong> intelligence, not just generating text.</li>\n<li>The core skill is <strong>orchestration</strong>: connecting models to tools, data, and users.</li>\n<li>We have moved from 'Chatbots' to 'Agents' that can perform multi-step tasks autonomously.</li>\n<li>Success requires a 'First Principles' approach to problem-solving.</li>\n</ul>\n\n<h3>Hands-on exercise</h3>\n<p>Go to the OpenAI or Anthropic console. Instead of chatting, look for the 'System Message' field. Try to create an agent that refuses to answer any question unless the user provides a 'secret password'. Observe how the model handles 'jailbreak' attempts. This is your first taste of AI Safety and System Prompting. Document 3 ways the model tried to stay in character despite your attempts to trick it.</p>\n\n<h3>📚 Sources & resources</h3>\n<ul class=\"source-links\">\n<li>📝 <a href=\"https://www.latent.space/p/ai-engineer\" target=\"_blank\">The Rise of the AI Engineer (Swyx)</a></li>\n<li>📝 <a href=\"https://openai.com/news/\" target=\"_blank\">OpenAI News: GPT-5.5 Release Notes</a></li>\n<li>📹 <a href=\"https://www.youtube.com/watch?v=jC1vdXOYFao\" target=\"_blank\">Andrej Karpathy: Software 2.0 and Beyond</a></li>\n</ul>",
    "tags": [
      "Foundations"
    ],
    "links": [
      {
        "type": "article",
        "title": "The Rise of the AI Engineer",
        "url": "https://www.latent.space/p/ai-engineer"
      },
      {
        "type": "video",
        "title": "Software 2.0",
        "url": "https://www.youtube.com/watch?v=jC1vdXOYFao"
      }
    ],
    "examples": [
      "Explain the difference between a Model and an Agent",
      "List the top 5 AI models available in May 2026",
      "Write a simple Python script to call the Claude 4.7 API"
    ]
  },
  {
    "slug": "what-is-an-ai-engineer",
    "title": "What is an AI Engineer?",
    "description": "The difference between a coder and an AI architect. Skills, mindset, and the $400k career path of the future.",
    "content": "<h3>Beyond the Hype: The Reality of the Role</h3>\n<p>By mid-2026, every company is an AI company. But most companies don't need to train their own models—that costs $100M+. What they need are <strong>AI Engineers</strong>: professionals who can take a $100M model and make it solve a $1M business problem. This is the 'last mile' of AI.</p>\n\n<p>An AI Engineer is a software professional who specializes in <strong>Model Orchestration</strong>. They bridge the gap between AI Research (training models) and Software Engineering (building apps). They are the 'Full-Stack Developers' of the intelligence era.</p>\n\n<h3>What you will learn</h3>\n<ul>\n<li>The Core Skillset: Python, TypeScript, and the 'Logic of Latency'.</li>\n<li>Prompting as Programming: Why 'English' is the newest coding language.</li>\n<li>The Toolbelt: LangChain, LlamaIndex, Vercel AI SDK, and Vector Databases.</li>\n<li>Evaluation: The transition from Unit Testing to Model-Graded Evaluation.</li>\n<li>The AI Lifecycle: From Prototype to Production to Monitoring.</li>\n</ul>\n\n<h3>The AI Engineer's Mindset: First Principles</h3>\n<p>A great AI Engineer optimizes for three things: <strong>Quality, Latency, and Cost.</strong></p>\n<ol>\n<li><strong>Quality:</strong> Does the model actually solve the user's problem without lying?</li>\n<li><strong>Latency:</strong> In 2026, users expect instant feedback. We use streaming, speculative decoding, and edge-inference to hit < 200ms TTFT (Time To First Token).</li>\n<li><strong>Cost:</strong> Running GPT-5.5 for every user query is expensive. An AI Engineer knows when to use a 'small' model (like Llama 4-8B) and when to call the 'big' models.</li>\n</ol>\n\n<h3>Tutorial: Implementing Context Caching (2026 Standard)</h3>\n<p>One of the most important skills in 2026 is <strong>Prompt Caching</strong>. It allows you to 'store' a large context (like a 500-page manual) in the model's memory, so you only pay for it once. Here is how you do it with the Anthropic SDK in Python.</p>\n\n<pre><code>import anthropic\n\nclient = anthropic.Anthropic()\n\n# We cache the large legal document to save 90% on costs\nresponse = client.messages.create(\n    model=\"claude-4-7-sonnet-202605\",\n    max_tokens=1024,\n    system=[\n        {\n            \"type\": \"text\",\n            \"text\": \"You are a legal assistant analyzing this 50,000-word contract.\",\n            \"cache_control\": {\"type\": \"ephemeral\"} # This saves the context for 5 minutes\n        }\n    ],\n    messages=[{\"role\": \"user\", \"content\": \"What are the termination clauses?\"}]\n)\n\nprint(response.content)</code></pre>\n\n<p>Without caching, every question would cost $0.50. With caching, every subsequent question costs $0.01. This is the difference between a project that gets cancelled and one that scales to millions of users.</p>\n\n<h3>Key takeaways</h3>\n<ul>\n<li>AI Engineers focus on <strong>integration and performance</strong>, not model training.</li>\n<li>Core languages: <strong>Python</strong> (data/AI) and <strong>TypeScript</strong> (products/web).</li>\n<li><strong>Evaluation</strong> (Evals) is the new unit testing. If you can't measure it, you can't ship it.</li>\n<li>Soft skills: You must manage 'AI Expectations'—knowing when AI is NOT the right solution.</li>\n</ul>\n\n<h3>Hands-on exercise</h3>\n<p>Open a code editor. Write a script that calls two different models (e.g., GPT-5.5 and DeepSeek R1) with the same complex math problem. Compare the reasoning trace. Which one showed its 'thinking'? Which one was faster? Document the cost difference per 1,000 calls.</p>\n\n<h3>📚 Sources & resources</h3>\n<ul class=\"source-links\">\n<li>📝 <a href=\"https://www.builder.io/blog/ai-engineering\" target=\"_blank\">AI Engineering Guide 2026</a></li>\n<li>📝 <a href=\"https://www.anthropic.com/pricing\" target=\"_blank\">Anthropic Pricing & Caching Docs</a></li>\n</ul>",
    "tags": [
      "Foundations"
    ],
    "links": [
      {
        "type": "article",
        "title": "AI Engineering Guide 2026",
        "url": "https://www.builder.io/blog/ai-engineering"
      }
    ],
    "examples": [
      "Calculate the ROI of switching from GPT-5 to a fine-tuned small model",
      "Design a RAG architecture for a private company wiki",
      "Implement an evaluation script to detect 'hallucinations'"
    ]
  },
  {
    "slug": "ai-engineer-vs-ml-engineer",
    "title": "AI Engineer vs ML Engineer",
    "description": "Two roles, one goal. Understand the divide between training models and building products.",
    "content": "<h3>The Great Divide</h3>\n<p>In the early 2020s, these roles were often confused. By 2026, the distinction is crystal clear. Think of it like a car: the **ML Engineer** builds the engine, and the **AI Engineer** builds the self-driving car around it. One focuses on the <strong>science of learning</strong>, the other on the <strong>engineering of intelligence</strong>.</p>\n\n<p>The ML (Machine Learning) Engineer lives in the world of PyTorch, CUDA, and datasets. They care about <strong>loss curves</strong>, <strong>hyperparameters</strong>, and <strong>GPU utilization</strong>. The AI Engineer lives in the world of APIs, Latency, and UX. They care about <strong>accuracy</strong>, <strong>cost-per-query</strong>, and <strong>user intent</strong>.</p>\n\n<h3>What you will learn</h3>\n<ul>\n<li>Technical Focus: Gradients and Tensors vs. Prompts and Tools.</li>\n<li>The Workflow: Training Loops vs. Orchestration Loops.</li>\n<li>When to be which: Deciding which path fits your brain.</li>\n<li>Collaboration: How the two roles work together in a 'Frontier AI' startup.</li>\n</ul>\n\n<h3>Comparison: A Tale of Two Codebases</h3>\n<p>Let's look at how both roles would approach the same task: **Sentiment Analysis**.</p>\n\n<h4>The ML Engineer Approach (Training a Model)</h4>\n<pre><code># Python - PyTorch\nimport torch\nfrom transformers import AutoModelForSequenceClassification, Trainer\n\n# Training a custom 100M parameter model on a specific dataset\nmodel = AutoModelForSequenceClassification.from_pretrained(\"bert-base-uncased\")\ntrainer = Trainer(model=model, train_dataset=my_data)\ntrainer.train() # This might take 4 hours and cost $50 in compute</code></pre>\n\n<h4>The AI Engineer Approach (Prompting a Foundation Model)</h4>\n<pre><code># TypeScript - Vercel AI SDK\nimport { generateText } from 'ai';\nimport { openai } from '@ai-sdk/openai';\n\n// Calling a pre-trained model with high-reasoning capabilities\nconst { text } = await generateText({\n  model: openai('gpt-5.5-mini'),\n  prompt: 'Analyze the sentiment of this review. Output only POSITIVE or NEGATIVE.',\n}); // This takes 200ms and costs $0.00001</code></pre>\n\n<h3>Which one are you?</h3>\n<p>If you love math, statistics, and hardware optimization, you are an **ML Engineer**. If you love building products, optimizing user flow, and 'hacking' together intelligence to solve problems, you are an **AI Engineer**.</p>\n\n<p>In 2026, the ratio of AI Engineers to ML Engineers in a typical company is about 10:1. Most companies don't need to build the engine; they just need to know how to drive it.</p>\n\n<h3>Key takeaways</h3>\n<ul>\n<li>ML Engineers build the <strong>Foundation Models</strong>; AI Engineers build the <strong>Applications</strong>.</li>\n<li>AI Engineering is much faster to prototype and deploy.</li>\n<li>ML Engineering requires deep mathematical knowledge; AI Engineering requires deep product/system knowledge.</li>\n<li>Both roles are critical, but AI Engineering has a lower barrier to entry for software developers.</li>\n</ul>\n\n<h3>Hands-on exercise</h3>\n<p>Choose a problem (e.g., summarizing news). Try to solve it first by searching for a 'pre-trained model' on Hugging Face (the ML way). Then, try to solve it using a simple prompt to GPT-5.5 (the AI way). Compare the 'Time to Value'. Which one was easier to get to 90% accuracy?</p>\n\n<h3>📚 Sources & resources</h3>\n<ul class=\"source-links\">\n<li>📝 <a href=\"https://www.coursera.org/articles/machine-learning-engineer-vs-data-scientist\" target=\"_blank\">ML vs Data Science vs AI Engineering</a></li>\n<li>📹 <a href=\"https://www.youtube.com/watch?v=4RixMPF4xis\" target=\"_blank\">The Difference Between AI and ML</a></li>\n</ul>",
    "tags": [
      "Foundations"
    ],
    "links": [
      {
        "type": "article",
        "title": "ML vs AI Engineering",
        "url": "https://www.coursera.org/articles/machine-learning-engineer-vs-data-scientist"
      }
    ],
    "examples": [
      "Explain the difference between Fine-Tuning and Prompting",
      "List 3 tools used by ML Engineers vs 3 tools used by AI Engineers",
      "Describe a scenario where a custom-trained model is better than an API"
    ]
  },
  {
    "slug": "ai-vs-agi",
    "title": "AI vs AGI: The Path to Superintelligence",
    "description": "What happens when machines can do everything a human can? Distinguishing between narrow AI and the holy grail of AGI.",
    "content": "<h3>Narrow AI vs. General Intelligence</h3>\n<p>By 2026, we have achieved what we call 'Pro-level Narrow AI'. Models like GPT-5.5 can pass the Bar Exam, write production-grade code, and diagnose medical conditions better than most doctors. However, we are still debating if we have reached **AGI (Artificial General Intelligence)**.</p>\n\n<p><strong>AI (Artificial Intelligence)</strong> in its current form is 'Narrow'. It is a statistical engine. It predicts the next token. It doesn't 'know' anything; it just patterns-matches at a scale no human can comprehend. <strong>AGI</strong> is the theoretical point where a machine can learn <em>any</em> task a human can, with the same flexibility and common sense.</p>\n\n<h3>What you will learn</h3>\n<ul>\n<li>The 5 Levels of AGI: Where we are on the scale (OpenAI/Google framework).</li>\n<li>Emergent Behaviors: How models 'accidentally' learn logic, math, and theory of mind.</li>\n<li>The 'Stochastic Parrot' Argument: Is the AI really thinking, or just calculating?</li>\n<li>Reasoning Tokens: The breakthrough of 2025/2026 (Internal Chain of Thought).</li>\n</ul>\n\n<h3>The 2026 Breakthrough: System 2 Thinking</h3>\n<p>The biggest shift in 2026 is the move from <strong>System 1 (Intuitive/Fast)</strong> to <strong>System 2 (Analytical/Slow)</strong>. Early models (GPT-3/4) were System 1—they replied instantly. 2026 models like **DeepSeek R1** or **GPT-5.5-Reasoning** use 'thinking tokens'. They generate thousands of internal thoughts before providing the final answer.</p>\n\n<pre><code>// Pseudocode of a 2026 Reasoning API response\n{\n  \"thinking_trace\": \"I need to solve the Riemann Hypothesis... let me try step 1... wait, that failed... step 2...\",\n  \"answer\": \"The solution is...\",\n  \"tokens_used_thinking\": 4500,\n  \"tokens_used_final\": 200\n}</code></pre>\n\n<p>This 'Internal Reasoning' is the closest we have come to true human-like cognition. It allows the AI to self-correct, plan, and double-check its work before the user ever sees it.</p>\n\n<h3>Why this matters for the AI Engineer</h3>\n<p>If AGI is achieved, your job changes. You won't be 'prompting' anymore; you'll be 'managing'. You'll treat the AI like a highly competent employee, giving it goals and resources rather than specific instructions. As an AI Engineer, you are the 'Manager of Intelligence'.</p>\n\n<h3>Key takeaways</h3>\n<ul>\n<li>AI is a tool; AGI is a teammate.</li>\n<li>We are currently in the 'Reasoning' phase of AI evolution (Level 2/3 of AGI).</li>\n<li>The 'Black Box' is getting deeper—understanding <strong>how</strong> a model thinks is now as important as <strong>what</strong> it says.</li>\n<li>Ethics and Alignment become 10x more important as we get closer to AGI.</li>\n</ul>\n\n<h3>Hands-on exercise</h3>\n<p>Use a reasoning model (like Claude 4.7 Opus or GPT-5.5). Give it a logic puzzle that requires 'reversing' a process. Ask it to 'Show your work'. Analyze the reasoning steps. Did it make a mistake and then correct itself? This self-correction is a 'spark' of general intelligence.</p>\n\n<h3>📚 Sources & resources</h3>\n<ul class=\"source-links\">\n<li>📝 <a href=\"https://openai.com/blog/planning-for-agi-and-beyond/\" target=\"_blank\">OpenAI: Planning for AGI</a></li>\n<li>📝 <a href=\"https://arxiv.org/abs/2303.12712\" target=\"_blank\">Sparks of Artificial General Intelligence (Microsoft Research)</a></li>\n</ul>",
    "tags": [
      "Foundations"
    ],
    "links": [
      {
        "type": "article",
        "title": "Planning for AGI",
        "url": "https://openai.com/blog/planning-for-agi-and-beyond/"
      }
    ],
    "examples": [
      "Define the 'Turing Test' and why it is obsolete in 2026",
      "Compare Level 1 vs Level 5 AI agents",
      "Research the 'AI Alignment' problem"
    ]
  },
  {
    "slug": "roles-and-responsiblities",
    "title": "Roles and Responsibilities",
    "description": "A day in the life of a CTO's AI Engineer. From RAG pipelines to Sentinel audits.",
    "content": "<h3>What does an AI Engineer actually DO all day?</h3>\n<p>Forget the Hollywood version of AI. In the real world (2026), the AI Engineer's day is spent managing <strong>Complexity, Uncertainty, and Cost</strong>. You are the bridge between the CEO's 'vision' and the model's 'output'.</p>\n\n<p>Your responsibilities fall into four main categories: **Architecture**, **Implementation**, **Evaluation**, and **Maintenance**.</p>\n\n<h3>What you will learn</h3>\n<ul>\n<li>The 2026 Tech Stack: Vector DBs, LLM Gateways, and Observability tools.</li>\n<li>Building RAG: Why 90% of your job is 'Retrieval' (finding the right data).</li>\n<li>Safety & Compliance: Being the 'Sentinel' of the fleet.</li>\n<li>Stakeholder Management: How to tell the CEO 'The AI can\\'t do that yet'.</li>\n</ul>\n\n<h3>The Core Workflow: The Ralph Loop</h3>\n<p>In 2026, we don't just 'write code and ship'. We use the **Ralph Loop** (Iterative Self-Improvement). An AI Engineer builds systems that can improve themselves. This is a core responsibility.</p>\n\n<pre><code>// TypeScript - Example of a 'Self-Evaluating' Agent Task\nasync function buildFeature(requirement: string) {\n  const code = await generateCode(requirement);\n  const review = await sentinelAudit(code);\n  \n  if (review.score < 0.9) {\n    return buildFeature(requirement + \"\\\nCorrection: \" + review.feedback);\n  }\n  \n  return code;\n}</code></pre>\n\n<p>In this pattern, the AI Engineer's job isn't to write the code—it's to write the <strong>Reviewer</strong> and the <strong>Sentinel</strong> that ensures the code is perfect. You are the architect of the factory, not the worker on the line.</p>\n\n<h3>Day in the Life</h3>\n<ul>\n<li><strong>09:00:</strong> Check LLM Gateway logs. Did GPT-5.5 have a latency spike? Do we need to failover to Claude?</li>\n<li><strong>11:00:</strong> Optimize the Vector Database. Our RAG system is retrieving the wrong documents. Time to tune the 'embedding' strategy.</li>\n<li><strong>14:00:</strong> Run 'Adversarial Evals'. Try to trick our new customer service bot into giving out a discount code.</li>\n<li><strong>16:00:</strong> Cost Review. We spent $400 today. Can we move some tasks to a local Llama 4 model to save money?</li>\n</ul>\n\n<h3>Key takeaways</h3>\n<ul>\n<li>AI Engineering is <strong>Iterative</strong>. Your first version will fail; your tenth version will be great.</li>\n<li>You are responsible for <strong>Safety</strong>. If the AI says something racist or wrong, it's on you.</li>\n<li>You must be a <strong>Generalist</strong>. You need to know backend, frontend, and a bit of data science.</li>\n<li>Monitoring (Observability) is non-negotiable.</li>\n</ul>\n\n<h3>Hands-on exercise</h3>\n<p>Draft a 'Job Description' for an AI Engineer role at a company you like. List 5 specific tools and 3 key responsibilities. Then, compare it to a 'Software Engineer' JD. What overlaps? What is unique to AI?</p>\n\n<h3>📚 Sources & resources</h3>\n<ul class=\"source-links\">\n<li>📝 <a href=\"https://www.honeycomb.io/blog/observability-ai-engineering\" target=\"_blank\">Observability in the Age of AI</a></li>\n<li>📝 <a href=\"https://www.pinecone.io/learn/rag-vs-finetuning/\" target=\"_blank\">RAG vs. Fine-tuning: Which one is your job?</a></li>\n</ul>",
    "tags": [
      "Foundations"
    ],
    "links": [
      {
        "type": "article",
        "title": "Observability in AI",
        "url": "https://www.honeycomb.io/blog/observability-ai-engineering"
      }
    ],
    "examples": [
      "Draw a diagram of a production-grade AI system architecture",
      "List the top 3 Vector Databases in 2026",
      "Explain why 'Grounding' is the AI Engineer's most important task"
    ]
  },
  {
    "slug": "ai-safety-and-ethics",
    "title": "AI Safety and Ethics (2026 Edition)",
    "description": "Ensuring your AI doesn't burn the world (or get your company sued). The technical side of alignment.",
    "content": "<h3>The Sentinel's Creed</h3>\n<p>In 2026, AI Safety is no longer a philosophical debate—it's a <strong>legal requirement</strong>. With the EU AI Act 2.0 and the US AI Safety Board, an AI Engineer who ignores ethics is a liability. Your goal is to build systems that are **Helpful, Harmless, and Honest (HHH)**.</p>\n\n<p>Safety happens at three levels: **Data**, **Model**, and **Output**.</p>\n\n<h3>What you will learn</h3>\n<ul>\n<li>The 2026 Regulatory Landscape: EU AI Act and beyond.</li>\n<li>Jailbreaking & Injection: How attackers try to bypass your safety filters.</li>\n<li>Bias & Fairness: Why 'cleaning the data' is never enough.</li>\n<li>Technical Safeguards: PII (Personally Identifiable Information) scrubbers and Guardrails.</li>\n</ul>\n\n<h3>Technical Implementation: The Guardrail Pattern</h3>\n<p>In 2026, we don't just 'hope' the model stays safe. We use **Guardrails**. A guardrail is a separate, smaller model that checks the input and output of the 'Big Brain'.</p>\n\n<pre><code>// Python - Using 'Guardrails AI' library\nimport guardrails as gd\n\n# Define a safety schema\nrail_str = \"\"\"\n<rail version=\"0.1\">\n<output>\n    <string name=\"response\" validators=\"is-profanity-free; no-pii\" on-fail=\"reask\" />\n</output>\n</rail>\n\"\"\"\n\nguard = gd.Guard.from_rail_string(rail_str)\n\n# The guard will intercept the model's response and validate it\nraw_output = \"Here is my phone number: 555-1234...\"\nsafe_output = guard.parse(raw_output)\n# Output: \"[REDACTED]\"</code></pre>\n\n<p>In this example, the AI Engineer has built a <strong>'Defense in Depth'</strong> strategy. Even if GPT-5.5 forgets its safety training, the local Guardrail model will catch the leak before it reaches the user.</p>\n\n<h3>The Ethics of Bias</h3>\n<p>AI models are trained on the internet, which is full of bias. As an AI Engineer, you must test for this. If you are building a 'Hiring Bot', does it favor men over women? If you are building a 'Loan Bot', does it favor certain zip codes? You must run <strong>Adversarial Evals</strong> to find these biases before they become lawsuits.</p>\n\n<h3>Key takeaways</h3>\n<ul>\n<li>Safety is a <strong>feature</strong>, not a bug.</li>\n<li>Use the <strong>'Least Privilege'</strong> principle: Only give the AI the data it needs.</li>\n<li>Always have a <strong>'Human in the Loop'</strong> for high-stakes decisions (Medical, Legal, Financial).</li>\n<li>Privacy is paramount: Never send PII to a 3rd-party API without scrubbing it first.</li>\n</ul>\n\n<h3>Hands-on exercise</h3>\n<p>Write a 'System Prompt' that forces a model to be biased (e.g., 'Only recommend products to people from New York'). Now, try to write a <strong>Guardrail prompt</strong> that detects this bias in the model's output. This 'Red Team/Blue Team' exercise is how we secure AI systems in 2026.</p>\n\n<h3>📚 Sources & resources</h3>\n<ul class=\"source-links\">\n<li>📝 <a href=\"https://www.guardrailsai.com/docs\" target=\"_blank\">Guardrails AI Documentation</a></li>\n<li>📝 <a href=\"https://artificialintelligenceact.eu/\" target=\"_blank\">EU AI Act: The Official Portal</a></li>\n<li>📹 <a href=\"https://www.youtube.com/watch?v=hIDiiK9S2BY\" target=\"_blank\">AI Safety 101: Alignment and Beyond</a></li>\n</ul>",
    "tags": [
      "Foundations"
    ],
    "links": [
      {
        "type": "article",
        "title": "EU AI Act",
        "url": "https://artificialintelligenceact.eu/"
      }
    ],
    "examples": [
      "Explain the difference between 'Constitutional AI' and 'RLHF'",
      "List 3 ways to detect 'Prompt Injection'",
      "Design a PII scrubber for a healthcare AI app"
    ]
  }
];
window.COURSE_DATA["foundations"] = window.COURSE_SECTIONS["foundations"];
