import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

if (!API_KEY) {
  console.warn('VITE_GEMINI_API_KEY is not set. Antigravity Agent will not function.');
}

export const genAI = new GoogleGenerativeAI(API_KEY);

export interface AgentContext {
  userId: string;
  identity: {
    age: number;
    mbti: string;
    profession: string[];
  };
  goals: {
    weightTarget: number; // kg
    halfMarathonTargetDate: string; // ISO date string
    halfMarathonTargetTime: number; // minutes
  };
}

export interface AgentResponse {
  message: string;
  reasoning?: string;
  actions?: Array<{
    type: string;
    payload: unknown;
  }>;
}

export class AntigravityAgent {
  private model: ReturnType<typeof genAI.getGenerativeModel>;
  private context: AgentContext;

  constructor(context: AgentContext) {
    this.model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    this.context = context;
  }

  async processQuery(query: string): Promise<AgentResponse> {
    const systemPrompt = this.buildSystemPrompt();
    
    try {
      const result = await this.model.generateContent({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nUser Query: ${query}` }],
          },
        ],
      });

      const response = await result.response;
      const text = response.text();

      return {
        message: text,
        reasoning: 'Generated via Gemini 3 Pro reasoning capability',
      };
    } catch (error) {
      console.error('Antigravity Agent error:', error);
      return {
        message: 'I encountered an error processing your query. Please check your API key configuration.',
      };
    }
  }

  private buildSystemPrompt(): string {
    return `You are the Executive Agent for Aegis-Omega (AO) System.

User Identity:
- Age: ${this.context.identity.age}
- MBTI: ${this.context.identity.mbti}
- Profession: ${this.context.identity.profession.join(', ')}

Current Goals:
- Weight Target: ${this.context.goals.weightTarget}kg
- Half Marathon Target: ${this.context.goals.halfMarathonTargetDate} (Sub-2h: ${this.context.goals.halfMarathonTargetTime} minutes)
- Required Pace: 10.55 km/h (5'41"/km)

You function as an Executive Agent, not a chatbot. Provide precise, actionable insights. Use LaTeX ($...$) for mathematical expressions when relevant.

Current Date: ${new Date().toISOString().split('T')[0]}`;
  }

  updateContext(newContext: Partial<AgentContext>): void {
    this.context = { ...this.context, ...newContext };
  }
}
