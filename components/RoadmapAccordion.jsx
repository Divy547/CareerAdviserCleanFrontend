import React, { useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProgressTracker from "./ProgressTracker";
import { 
  Briefcase, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  Target, 
  TrendingUp,
  Users,
  DollarSign,
  MapPin
} from "lucide-react";

// Job-specific learning paths and checklists
const jobLearningPaths = {
  "Software Developer": {
    skills: [
      { name: "Programming Languages", items: ["Python", "JavaScript", "Java", "C++", "Go"], completed: false },
      { name: "Frameworks & Libraries", items: ["React", "Node.js", "Django", "Spring Boot", "Express.js"], completed: false },
      { name: "Version Control", items: ["Git", "GitHub", "GitLab", "Bitbucket"], completed: false },
      { name: "Testing", items: ["Unit Testing", "Integration Testing", "Jest", "Pytest", "JUnit"], completed: false },
      { name: "DevOps", items: ["Docker", "Kubernetes", "CI/CD", "AWS/Azure", "Linux"], completed: false }
    ],
    projects: [
      "Build a full-stack web application",
      "Create a REST API",
      "Develop a mobile app",
      "Contribute to open source projects",
      "Build a portfolio website"
    ]
  },
  "Data Scientist": {
    skills: [
      { name: "Programming", items: ["Python", "R", "SQL", "Jupyter Notebooks"], completed: false },
      { name: "Data Analysis", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"], completed: false },
      { name: "Machine Learning", items: ["Scikit-learn", "TensorFlow", "PyTorch", "Keras"], completed: false },
      { name: "Statistics", items: ["Statistical Analysis", "Hypothesis Testing", "A/B Testing"], completed: false },
      { name: "Data Visualization", items: ["Tableau", "Power BI", "D3.js", "Matplotlib"], completed: false }
    ],
    projects: [
      "Analyze a real dataset",
      "Build a predictive model",
      "Create data visualizations",
      "Participate in Kaggle competitions",
      "Develop a data pipeline"
    ]
  },
  "Web Developer": {
    skills: [
      { name: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Vue.js", "Angular"], completed: false },
      { name: "Backend", items: ["Node.js", "Express", "Python", "Django", "PHP", "Ruby on Rails"], completed: false },
      { name: "Database", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"], completed: false },
      { name: "Tools", items: ["Webpack", "Babel", "Sass", "TypeScript", "npm/yarn"], completed: false },
      { name: "Deployment", items: ["Netlify", "Vercel", "Heroku", "AWS", "Docker"], completed: false }
    ],
    projects: [
      "Build a responsive website",
      "Create a web application",
      "Develop a blog platform",
      "Build an e-commerce site",
      "Create a portfolio website"
    ]
  },
  "Data Analyst": {
    skills: [
      { name: "Analytics Tools", items: ["Excel", "Google Analytics", "Tableau", "Power BI"], completed: false },
      { name: "Programming", items: ["Python", "R", "SQL", "Pandas"], completed: false },
      { name: "Statistics", items: ["Descriptive Statistics", "Inferential Statistics", "Regression Analysis"], completed: false },
      { name: "Visualization", items: ["Charts", "Dashboards", "Infographics", "Storytelling"], completed: false },
      { name: "Business Skills", items: ["Domain Knowledge", "Communication", "Problem Solving"], completed: false }
    ],
    projects: [
      "Analyze business metrics",
      "Create interactive dashboards",
      "Perform A/B testing analysis",
      "Build forecasting models",
      "Present data insights to stakeholders"
    ]
  }
};

export default function RoadmapAccordion({ advice }) {
  const [selectedJob, setSelectedJob] = useState(null);
  const [completedItems, setCompletedItems] = useState({});

  if (!advice?.learning_roadmap) return null;

  const handleCheckboxChange = (jobName, skillName, itemIndex) => {
    const key = `${jobName}-${skillName}-${itemIndex}`;
    setCompletedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getJobOptions = () => {
    if (!advice?.roles) return [];
    return advice.roles.map(role => ({
      title: role.title,
      probability: role.probability,
      description: role.description
    }));
  };

  const renderJobSpecificPath = (jobName) => {
    const path = jobLearningPaths[jobName];
    if (!path) return null;

    return (
      <div className="space-y-6">
        {/* Skills Checklist */}
        <div>
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            Skills to Master
          </h4>
          <div className="space-y-4">
            {path.skills.map((skill, skillIndex) => (
              <Card key={skillIndex} className="p-4">
                <h5 className="font-medium mb-3 text-gray-900 dark:text-gray-100">
                  {skill.name}
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {skill.items.map((item, itemIndex) => {
                    const key = `${jobName}-${skill.name}-${itemIndex}`;
                    const isCompleted = completedItems[key];
                    return (
                      <div key={itemIndex} className="flex items-center space-x-2">
                        <Checkbox
                          id={key}
                          checked={isCompleted}
                          onCheckedChange={() => handleCheckboxChange(jobName, skill.name, itemIndex)}
                        />
                        <label
                          htmlFor={key}
                          className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                            isCompleted ? 'line-through text-gray-500' : 'text-gray-900 dark:text-gray-100'
                          }`}
                        >
                          {item}
                        </label>
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Ideas */}
        <div>
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-green-600" />
            Project Ideas
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {path.projects.map((project, index) => (
              <Card key={index} className="p-3 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-green-800 dark:text-green-200">{project}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full space-y-8">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-green-600 to-blue-600 dark:from-green-400 dark:to-blue-400 bg-clip-text text-transparent">
          🛤️ Learning Roadmap
        </h2>
        <p className="text-gray-600 dark:text-slate-300">
          Choose your target role and get a detailed learning path with checklists
        </p>
      </div>

      {/* Job Options */}
      <Card className="p-6 bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-slate-100">
            <Briefcase className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            Choose Your Target Role
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {getJobOptions().map((job, index) => (
              <Card 
                key={index} 
                className={`p-4 cursor-pointer transition-all hover:shadow-lg border ${
                  selectedJob === job.title 
                    ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800' 
                    : 'hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-600'
                }`}
                onClick={() => setSelectedJob(job.title)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-slate-100">
                    {job.title}
                  </h3>
                  <Badge variant="secondary" className="text-xs bg-gray-100 dark:bg-slate-600 text-gray-700 dark:text-slate-200">
                    {Math.round(job.probability * 100)}% match
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-slate-300 mb-3">
                  {job.description}
                </p>
                <Button 
                  variant={selectedJob === job.title ? "default" : "outline"}
                  size="sm"
                  className="w-full"
                >
                  {selectedJob === job.title ? "Selected" : "Select This Role"}
                </Button>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* General Roadmap */}
      <Card className="p-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            General Learning Path
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible>
            {Array.isArray(advice?.learning_roadmap) &&
              advice.learning_roadmap.map((step) => (
                <AccordionItem value={`step-${step.step}`} key={step.step}>
                  <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-500">{step.estimated_time}</span>
                      </div>
                      <span className="font-medium">{step.step}. {step.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-gray-700 dark:text-gray-300">{step.description}</p>
                  </AccordionContent>
                </AccordionItem>
              ))
            }
          </Accordion>
        </CardContent>
      </Card>

      {/* Job-Specific Learning Path */}
      {selectedJob && (
        <div className="space-y-6">
          {/* Progress Tracker */}
          <ProgressTracker 
            completedItems={completedItems}
            jobName={selectedJob}
            jobLearningPaths={jobLearningPaths}
          />
          
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                {selectedJob} - Detailed Learning Path
              </CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Track your progress with interactive checklists
              </p>
            </CardHeader>
            <CardContent>
              {renderJobSpecificPath(selectedJob)}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Market Insights */}
      {advice?.market_insights && (
        <Card className="p-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              Market Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <Users className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 dark:text-gray-400">Demand Level</div>
                <div className="font-semibold text-orange-800 dark:text-orange-200 capitalize">
                  {advice.market_insights.demand_level}
                </div>
              </div>
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 dark:text-gray-400">Salary Range</div>
                <div className="font-semibold text-green-800 dark:text-green-200">
                  {advice.market_insights.salary_range}
                </div>
              </div>
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 dark:text-gray-400">Growth</div>
                <div className="font-semibold text-blue-800 dark:text-blue-200 text-xs">
                  {advice.market_insights.growth_prospects}
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <MapPin className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 dark:text-gray-400">Industries</div>
                <div className="font-semibold text-purple-800 dark:text-purple-200 text-xs">
                  {advice.market_insights.key_industries?.slice(0, 2).join(", ")}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
