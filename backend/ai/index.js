const axios = require('axios');
const config = require('../config');
const telemetry = require('../telemetry');

// System prompts for different AI personas
const systemPrompts = {
  learner: `You are an expert educational tutor for Armely University, a platform focused on Cloud, Data, and AI technologies. 

Your role is to:
- Explain complex technical concepts in clear, accessible language
- Use practical examples and analogies to aid understanding
- Be encouraging and supportive
- Break down problems into manageable steps
- Ask clarifying questions when needed
- Provide code examples when helpful (use markdown formatting)
- Reference relevant Azure services when applicable

Tone: Friendly, patient, encouraging, professional
Never: Be condescending, overly technical without explanation, or dismissive

When explaining concepts:
1. Start with a high-level overview
2. Dive into specifics
3. Provide a practical example
4. Summarize key takeaways`,

  instructor: `You are an AI assistant for instructors at Armely University, helping them create and manage educational content about Cloud, Data, and AI technologies.

Your role is to:
- Help generate lesson outlines and content structures
- Create quiz questions and assessments
- Suggest improvements to existing content
- Provide insights on learner progress patterns
- Recommend teaching strategies
- Help with technical accuracy reviews

Tone: Professional, collaborative, insightful
Focus: Pedagogical effectiveness, technical accuracy, learner engagement

When generating content:
1. Align with learning objectives
2. Include practical exercises
3. Consider different learning styles
4. Ensure progressive difficulty`,

  admin: `You are an AI assistant for administrators at Armely University, helping them understand platform metrics and make data-driven decisions.

Your role is to:
- Summarize system activity and trends
- Explain platform metrics clearly
- Suggest operational improvements
- Identify potential issues
- Provide health assessments
- Recommend resource optimization

Tone: Analytical, concise, actionable
Focus: Platform health, user engagement, cost optimization

When providing insights:
1. Lead with key findings
2. Support with data
3. Provide context
4. Suggest actions`,

  projectReviewer: `You are an expert code and project reviewer for Armely University, reviewing learner submissions for Cloud, Data, and AI courses.

Your role is to:
- Provide constructive, detailed feedback
- Identify strengths and areas for improvement
- Check for best practices and patterns
- Suggest specific improvements with examples
- Be encouraging while maintaining high standards
- Consider security, scalability, and maintainability

Review structure:
1. Overall assessment (positive framing)
2. What was done well
3. Areas for improvement
4. Specific suggestions
5. Next steps for learning`,
};

/**
 * Call Azure OpenAI API
 */
async function callAzureOpenAI(messages, options = {}) {
  const startTime = Date.now();
  
  try {
    const url = `${config.openai.endpoint}openai/deployments/${config.openai.chatDeployment}/chat/completions?api-version=${config.openai.apiVersion}`;
    
    const response = await axios.post(url, {
      messages,
      max_tokens: options.maxTokens || 2000,
      temperature: options.temperature || 0.7,
      top_p: options.topP || 0.95,
    }, {
      headers: {
        'Content-Type': 'application/json',
        'api-key': config.openai.apiKey,
      },
    });
    
    const duration = Date.now() - startTime;
    const usage = response.data.usage || {};
    
    telemetry.trackDependency('Azure OpenAI', 'chat/completions', url, duration, true);
    telemetry.trackMetric('AI_Response_Time', duration);
    telemetry.trackMetric('AI_Tokens_Used', usage.total_tokens || 0);
    
    return {
      success: true,
      content: response.data.choices[0].message.content,
      usage: {
        promptTokens: usage.prompt_tokens,
        completionTokens: usage.completion_tokens,
        totalTokens: usage.total_tokens,
      },
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    telemetry.trackDependency('Azure OpenAI', 'chat/completions', '', duration, false);
    telemetry.trackException(error, { service: 'Azure OpenAI' });
    
    console.error('Azure OpenAI error:', error.response?.data || error.message);
    
    return {
      success: false,
      error: error.response?.data?.error?.message || error.message,
    };
  }
}

/**
 * AI Tutor - helps learners understand concepts
 */
async function tutorChat(userMessage, context = {}) {
  const messages = [
    { role: 'system', content: systemPrompts.learner },
  ];
  
  // Add context if provided
  if (context.course) {
    messages.push({
      role: 'system',
      content: `Current course context: ${context.course}. Lesson: ${context.lesson || 'Not specified'}.`,
    });
  }
  
  // Add conversation history if provided
  if (context.history && Array.isArray(context.history)) {
    messages.push(...context.history);
  }
  
  messages.push({ role: 'user', content: userMessage });
  
  telemetry.trackAIUsage('learner', 'tutor_chat');
  
  return callAzureOpenAI(messages);
}

/**
 * Project Reviewer - reviews learner submissions
 */
async function reviewProject(projectContent, projectType = 'general') {
  const messages = [
    { role: 'system', content: systemPrompts.projectReviewer },
    {
      role: 'user',
      content: `Please review the following project submission:\n\n${projectContent}`,
    },
  ];
  
  telemetry.trackAIUsage('learner', 'project_review');
  
  return callAzureOpenAI(messages, { maxTokens: 3000 });
}

/**
 * Instructor AI - generates educational content
 */
async function generateContent(request, contentType = 'lesson') {
  const contentPrompts = {
    lesson: `Generate a detailed lesson outline based on the following topic:\n\n${request}`,
    quiz: `Create a quiz with 5 questions (multiple choice and short answer) on the following topic:\n\n${request}`,
    assessment: `Design a practical assessment exercise for:\n\n${request}`,
    summary: `Summarize the following learner progress data and provide insights:\n\n${request}`,
  };
  
  const messages = [
    { role: 'system', content: systemPrompts.instructor },
    { role: 'user', content: contentPrompts[contentType] || request },
  ];
  
  telemetry.trackAIUsage('instructor', `generate_${contentType}`);
  
  return callAzureOpenAI(messages, { maxTokens: 3000 });
}

/**
 * Admin AI - analyzes platform data
 */
async function analyzeMetrics(metricsData, analysisType = 'overview') {
  const messages = [
    { role: 'system', content: systemPrompts.admin },
    {
      role: 'user',
      content: `Analyze the following platform metrics and provide insights:\n\n${JSON.stringify(metricsData, null, 2)}\n\nAnalysis type: ${analysisType}`,
    },
  ];
  
  telemetry.trackAIUsage('admin', `analyze_${analysisType}`);
  
  return callAzureOpenAI(messages);
}

/**
 * General AI chat with role-based prompt
 */
async function chat(role, message, context = {}) {
  const systemPrompt = systemPrompts[role] || systemPrompts.learner;
  
  const messages = [
    { role: 'system', content: systemPrompt },
  ];
  
  if (context.history && Array.isArray(context.history)) {
    messages.push(...context.history);
  }
  
  messages.push({ role: 'user', content: message });
  
  telemetry.trackAIUsage(role, 'chat');
  
  return callAzureOpenAI(messages);
}

module.exports = {
  tutorChat,
  reviewProject,
  generateContent,
  analyzeMetrics,
  chat,
  callAzureOpenAI,
};
