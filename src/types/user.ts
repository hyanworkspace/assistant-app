export interface UserIdentity {
  age: number;
  mbti: string;
  profession: string[];
}

export interface UserGoals {
  weightTarget: number; // kg
  currentWeight?: number; // kg
  halfMarathonTargetDate: string; // ISO date string
  halfMarathonTargetTime: number; // minutes (120 for sub-2h)
}

export interface UserProfile {
  id: string;
  identity: UserIdentity;
  goals: UserGoals;
}

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'default',
  identity: {
    age: 32,
    mbti: 'INTJ',
    profession: ['Applied Mathematician', 'Quant Trader'],
  },
  goals: {
    weightTarget: 50,
    halfMarathonTargetDate: '2026-12-31',
    halfMarathonTargetTime: 120, // 2 hours in minutes
  },
};
