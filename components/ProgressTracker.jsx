import React from "react";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Target } from "lucide-react";

export default function ProgressTracker({ completedItems, jobName, jobLearningPaths }) {
  if (!jobName || !jobLearningPaths[jobName]) return null;

  const path = jobLearningPaths[jobName];
  const totalItems = path.skills.reduce((total, skill) => total + skill.items.length, 0);
  const completedCount = Object.keys(completedItems).filter(key => 
    key.startsWith(jobName) && completedItems[key]
  ).length;
  
  const progressPercentage = totalItems > 0 ? (completedCount / totalItems) * 100 : 0;

  return (
    <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800/50 dark:to-slate-700/50 border-blue-200 dark:border-slate-600 backdrop-blur-sm">
      <CardContent className="p-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-gray-900 dark:text-slate-100">
              Progress Tracker
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-slate-200">
              {completedCount}/{totalItems} completed
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <Progress value={progressPercentage} className="h-2" />
          <div className="flex justify-between text-xs text-gray-600 dark:text-slate-400">
            <span>0%</span>
            <span className="font-medium">{Math.round(progressPercentage)}% Complete</span>
            <span>100%</span>
          </div>
        </div>

        {progressPercentage === 100 && (
          <div className="mt-3 p-3 bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span className="text-sm font-medium text-green-800 dark:text-green-200">
                🎉 Congratulations! You've completed all skills for {jobName}!
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
