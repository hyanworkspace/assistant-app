import { differenceInDays, differenceInHours } from 'date-fns';

export interface HalfMarathonMetrics {
  daysRemaining: number;
  hoursRemaining: number;
  targetPace: {
    kmh: number;
    minPerKm: string;
  };
  requiredSpeed: number; // km/h
}

/**
 * Calculate half marathon metrics based on target date and time
 * Formula: v_required = 21.0975 km / target_time_hours
 */
export const calculateHalfMarathonMetrics = (
  targetDate: string,
  targetTimeMinutes: number
): HalfMarathonMetrics => {
  const now = new Date();
  const target = new Date(targetDate);
  const targetTimeHours = targetTimeMinutes / 60;
  
  // Required speed: 21.0975 km / target_time_hours
  const requiredSpeed = 21.0975 / targetTimeHours;
  
  // Convert to min/km
  const minPerKm = 60 / requiredSpeed;
  const minutes = Math.floor(minPerKm);
  const seconds = Math.floor((minPerKm - minutes) * 60);
  const paceString = `${minutes}'${seconds.toString().padStart(2, '0')}"`;

  return {
    daysRemaining: Math.max(0, differenceInDays(target, now)),
    hoursRemaining: Math.max(0, differenceInHours(target, now)),
    targetPace: {
      kmh: Number(requiredSpeed.toFixed(2)),
      minPerKm: paceString,
    },
    requiredSpeed,
  };
};

export const calculateWeightProgress = (
  currentWeight: number | undefined,
  targetWeight: number
): {
  progress: number; // percentage
  remaining: number; // kg
  status: 'on_track' | 'ahead' | 'behind';
} => {
  if (!currentWeight) {
    return {
      progress: 0,
      remaining: targetWeight,
      status: 'on_track',
    };
  }

  const remaining = currentWeight - targetWeight;
  const progress = remaining > 0 ? (remaining / (currentWeight + targetWeight)) * 100 : 100;

  return {
    progress: Math.max(0, Math.min(100, progress)),
    remaining: Math.max(0, remaining),
    status: remaining <= 0 ? 'ahead' : remaining <= 2 ? 'on_track' : 'behind',
  };
};
