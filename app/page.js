"use client"

import { useState } from "react";
import CareerAdvisorDashboard from "@/components/CareerAdvisorDashboard";
import InputSection from "@/components/InputSection";
import RoadmapAccordion from "@/components/RoadmapAccordion";
import LearningResourcesCarousel from "@/components/LearningResourcesCarousel";
import { ModeToggle } from "@/components/ModeToggle";
import ErrorAlert from "@/components/ErrorAlert";


export default function Home() {

  const [InputValue, setInputValue] = useState("")
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState(null);
  const [roles, setRoles] = useState([]);
  const [probabilities, setProbabilities] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [response, setResponse] = useState(false);
  const [error, setError] = useState(null);

  const allSkills = [
    // Programming Languages
    "python", "javascript", "java", "c++", "c#", "rust", "go", "golang", "ruby", "php", 
    "swift", "kotlin", "scala", "r", "matlab", "perl", "haskell", "clojure", "erlang",
    "typescript", "dart", "lua", "assembly", "c", "objective-c", "f#", "ocaml",
    
    // Web Technologies
    "html", "html5", "css", "css3", "react", "vue", "angular", "svelte", "next.js", "nuxt.js",
    "node.js", "express", "django", "flask", "fastapi", "spring", "spring boot", "laravel",
    "rails", "asp.net", "jquery", "bootstrap", "tailwind", "sass", "scss", "less",
    
    // Data Science & ML
    "pandas", "numpy", "scipy", "matplotlib", "seaborn", "plotly", "tensorflow", "pytorch",
    "keras", "scikit-learn", "opencv", "nltk", "spacy", "gensim", "xgboost", "lightgbm",
    "machine learning", "deep learning", "neural networks", "nlp", "computer vision",
    "data science", "data analysis", "statistics", "probability", "linear algebra",
    
    // Databases
    "sql", "mysql", "postgresql", "mongodb", "redis", "elasticsearch", "cassandra",
    "dynamodb", "sqlite", "oracle", "sql server", "mariadb", "neo4j", "influxdb",
    
    // Cloud & DevOps
    "aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "terraform", "ansible",
    "jenkins", "gitlab ci", "github actions", "circleci", "travis ci", "linux", "unix",
    "bash", "shell scripting", "powershell", "vagrant", "prometheus", "grafana",
    
    // Mobile Development
    "react native", "flutter", "xamarin", "ionic", "cordova", "phonegap", "android",
    "ios", "swift ui", "jetpack compose", "kotlin multiplatform",
    
    // Tools & Frameworks
    "git", "github", "gitlab", "bitbucket", "jira", "confluence", "slack", "discord",
    "vscode", "intellij", "eclipse", "vim", "emacs", "sublime", "atom",
    
    // Analytics & Visualization
    "excel", "tableau", "power bi", "looker", "metabase", "redash", "superset",
    "data visualization", "business intelligence", "etl", "data pipeline",
    
    // Testing
    "jest", "mocha", "chai", "cypress", "selenium", "pytest", "junit", "testng",
    "rspec", "phpunit", "karma", "jasmine", "enzyme", "testing", "tdd", "bdd",
    
    // Other Technologies
    "blockchain", "ethereum", "solidity", "web3", "smart contracts", "cryptocurrency",
    "microservices", "api", "rest", "graphql", "grpc", "websockets", "rabbitmq",
    "kafka", "apache spark", "hadoop", "airflow", "dbt", "snowflake", "bigquery"
  ];

  function extractSkills(input) {
    const lowerInput = input.toLowerCase();
    const foundSkills = [];
    
    // Sort skills by length (longest first) to avoid partial matches
    const sortedSkills = [...allSkills].sort((a, b) => b.length - a.length);
    
    sortedSkills.forEach(skill => {
      const skillLower = skill.toLowerCase();
      // Use word boundaries to avoid partial matches
      const regex = new RegExp(`\\b${skillLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(lowerInput)) {
        foundSkills.push(skill);
      }
    });
    
    // Remove duplicates and sort
    return [...new Set(foundSkills)].sort();
  }

  // Update advice, roles, and probabilities when response changes
  const handleClick = async () => {
    if (!InputValue.trim()) {
      setError("Please enter your skills and experience first!");
      return;
    }
    setLoading(true);
    setError(null);
    setRoles([]);
    setProbabilities([]);
    setAdvice(null);
    setResponse(false);
    setUserSkills([]);
    setMissingSkills([]);

    try {
      const res = await fetch("https://careeradvisercleanbackend-production.up.railway.app/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_input: InputValue }),
      });

      if (!res.ok) throw new Error("Failed to fetch response");

      const result = await res.json();
      console.log(result)
      setResponse(true)

      const parsedAdvice = cleanAndParseAdvice(result.gemini_advice);
      console.log("Parsed advice:", parsedAdvice);
      if (parsedAdvice) {
        setAdvice(parsedAdvice);
        // Extract roles and probabilities from the new format
        setRoles(parsedAdvice.roles?.map(role => role.title) || []);
        setProbabilities(parsedAdvice.roles?.map(role => role.probability) || []);
        setMissingSkills(parsedAdvice?.missing_skill_gaps || []);
      }
      const skillsFound = extractSkills(InputValue);
      console.log("Extracted skills:", skillsFound);
      console.log("Input text:", InputValue);
      setUserSkills(skillsFound);

    } catch (err) {
      console.error("Error fetching career advice:", err);
      setError("Sorry, there was an error getting your career advice. Please try again.");
    } finally {
      setLoading(false);
    }

  }

  function cleanAndParseAdvice(adviceStr) {
    try {
      // Remove ```json ... ```
      const cleaned = adviceStr.replace(/```json|```/g, "").trim();
      return JSON.parse(cleaned);
    } catch (err) {
      console.error("Failed to parse Gemini advice:", err);
      return null;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      {/* Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              🚀 AI Career Advisor
            </h1>
            <p className="text-gray-600 dark:text-slate-300 mt-2">
              Get personalized career guidance powered by AI
            </p>
          </div>
          <ModeToggle />
        </div>

        {/* Input Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <InputSection 
            inputValue={InputValue} 
            setInputValue={setInputValue} 
            handleClick={handleClick} 
            loading={loading} 
          />
        </div>

        {/* Results Section */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center gap-3 text-lg text-gray-700 dark:text-slate-200">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 dark:border-blue-400"></div>
              Analyzing your skills and generating career insights...
            </div>
          </div>
        )}

        {response && advice && (
          <div className="space-y-12">
            {/* Career Dashboard */}
            <CareerAdvisorDashboard 
              rolesData={{ roles, probabilities }} 
              userSkills={userSkills} 
              missingSkills={missingSkills} 
              resources={advice?.resources} 
            />
            
            {/* Learning Roadmap */}
            <RoadmapAccordion advice={advice} />
            
            {/* Learning Resources */}
            <LearningResourcesCarousel resources={advice?.resources} />
          </div>
        )}

        {/* Welcome Message */}
        {!response && !loading && (
          <div className="text-center py-16">
            <div className="max-w-2xl mx-auto">
              <div className="text-6xl mb-6">🎯</div>
              <h2 className="text-2xl font-semibold text-gray-700 dark:text-slate-200 mb-4">
                Ready to discover your career path?
              </h2>
              <p className="text-gray-600 dark:text-slate-300 mb-8">
                Tell us about your skills, experience, and career goals. Our AI will provide personalized recommendations, learning paths, and market insights.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-500 dark:text-slate-400">
                <div className="flex flex-col items-center p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="font-medium text-gray-700 dark:text-slate-200">Career Matching</div>
                  <div className="text-gray-500 dark:text-slate-400">Find roles that fit your skills</div>
                </div>
                <div className="flex flex-col items-center p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700">
                  <div className="text-2xl mb-2">📈</div>
                  <div className="font-medium text-gray-700 dark:text-slate-200">Skill Gaps</div>
                  <div className="text-gray-500 dark:text-slate-400">Identify what to learn next</div>
                </div>
                <div className="flex flex-col items-center p-4 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700">
                  <div className="text-2xl mb-2">🛤️</div>
                  <div className="font-medium text-gray-700 dark:text-slate-200">Learning Path</div>
                  <div className="text-gray-500 dark:text-slate-400">Step-by-step roadmap</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Error Alert */}
      {error && <ErrorAlert message={error} onClose={() => setError(null)} />}
    </div>
  );
}
