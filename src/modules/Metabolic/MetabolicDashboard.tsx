import { useMemo } from 'react';
import { Target, Timer, TrendingDown } from 'lucide-react';
import { calculateHalfMarathonMetrics, calculateWeightProgress } from '../../utils/metabolic';
import { type UserProfile } from '../../types/user';

interface MetabolicDashboardProps {
  profile: UserProfile;
}

export const MetabolicDashboard = ({ profile }: MetabolicDashboardProps) => {
  const halfMarathonMetrics = useMemo(
    () => calculateHalfMarathonMetrics(
      profile.goals.halfMarathonTargetDate,
      profile.goals.halfMarathonTargetTime
    ),
    [profile.goals.halfMarathonTargetDate, profile.goals.halfMarathonTargetTime]
  );

  const weightProgress = useMemo(
    () => calculateWeightProgress(profile.goals.currentWeight, profile.goals.weightTarget),
    [profile.goals.currentWeight, profile.goals.weightTarget]
  );

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
      {/* Identity Header */}
      <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
        <h2 className="text-xl font-semibold text-white mb-2">
          Aegis-Omega System
        </h2>
        <p className="text-gray-400 text-sm">
          {profile.identity.age}yo {profile.identity.mbti} • {profile.identity.profession.join(' • ')}
        </p>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Weight Target Card */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Weight Target</h3>
            </div>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              weightProgress.status === 'ahead' ? 'bg-green-900/30 text-green-400' :
              weightProgress.status === 'on_track' ? 'bg-blue-900/30 text-blue-400' :
              'bg-yellow-900/30 text-yellow-400'
            }`}>
              {weightProgress.status === 'ahead' ? 'Ahead' :
               weightProgress.status === 'on_track' ? 'On Track' : 'Behind'}
            </span>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">
                {profile.goals.currentWeight?.toFixed(1) || '--'}
              </span>
              <span className="text-gray-400">/ {profile.goals.weightTarget} kg</span>
            </div>
            
            {profile.goals.currentWeight && (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <TrendingDown className="w-4 h-4" />
                <span>{weightProgress.remaining.toFixed(1)} kg remaining</span>
              </div>
            )}
            
            <div className="w-full bg-dark-bg rounded-full h-2 mt-4">
              <div
                className={`h-2 rounded-full transition-all ${
                  weightProgress.status === 'ahead' ? 'bg-green-500' :
                  weightProgress.status === 'on_track' ? 'bg-blue-500' :
                  'bg-yellow-500'
                }`}
                style={{ width: `${weightProgress.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Half Marathon Countdown Card */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Timer className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-white">Half Marathon</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="text-sm text-gray-400 mb-1">Target Date</div>
              <div className="text-lg font-semibold text-white">
                {new Date(profile.goals.halfMarathonTargetDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-bold text-white">
                  {halfMarathonMetrics.daysRemaining}
                </div>
                <div className="text-xs text-gray-400">Days Remaining</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">
                  {halfMarathonMetrics.hoursRemaining}
                </div>
                <div className="text-xs text-gray-400">Hours Remaining</div>
              </div>
            </div>

            <div className="pt-4 border-t border-dark-border">
              <div className="text-sm text-gray-400 mb-1">Required Pace</div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-white">
                  {halfMarathonMetrics.targetPace.minPerKm}
                </span>
                <span className="text-sm text-gray-400">/km</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {halfMarathonMetrics.targetPace.kmh} km/h
              </div>
            </div>

            {/* Mathematical Formula Display */}
            <div className="pt-2 text-xs text-gray-500 font-mono bg-dark-bg p-2 rounded">
              {`$v_{required} = \\frac{21.0975\\text{ km}}{2\\text{ h}} \\approx ${halfMarathonMetrics.targetPace.kmh}\\text{ km/h}$`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
