"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Github, 
  ExternalLink, 
  Star, 
  GitFork, 
  BookOpen, 
  Code, 
  GraduationCap,
  Zap,
  Globe
} from "lucide-react";

// Curated GitHub repositories with collective learning resources
const githubRepos = {
  "Programming": [
    {
      name: "awesome-python",
      owner: "vinta",
      description: "A curated list of awesome Python frameworks, libraries, software and resources",
      stars: "200k+",
      topics: ["python", "awesome", "curated", "resources"],
      url: "https://github.com/vinta/awesome-python"
    },
    {
      name: "awesome-javascript",
      owner: "sindresorhus",
      description: "A collection of awesome browser-side JavaScript libraries, resources and shiny things",
      stars: "30k+",
      topics: ["javascript", "awesome", "frontend", "resources"],
      url: "https://github.com/sindresorhus/awesome-javascript"
    },
    {
      name: "awesome-java",
      owner: "akullpp",
      description: "A curated list of awesome Java frameworks, libraries and software",
      stars: "40k+",
      topics: ["java", "awesome", "backend", "frameworks"],
      url: "https://github.com/akullpp/awesome-java"
    },
    {
      name: "awesome-go",
      owner: "avelino",
      description: "A curated list of awesome Go frameworks, libraries and software",
      stars: "100k+",
      topics: ["golang", "awesome", "backend", "performance"],
      url: "https://github.com/avelino/awesome-go"
    }
  ],
  "Web Development": [
    {
      name: "awesome-react",
      owner: "enaqx",
      description: "A collection of awesome things regarding React ecosystem",
      stars: "60k+",
      topics: ["react", "awesome", "frontend", "components"],
      url: "https://github.com/enaqx/awesome-react"
    },
    {
      name: "awesome-vue",
      owner: "vuejs",
      description: "A curated list of awesome things related to Vue.js",
      stars: "70k+",
      topics: ["vue", "awesome", "frontend", "framework"],
      url: "https://github.com/vuejs/awesome-vue"
    },
    {
      name: "awesome-nodejs",
      owner: "sindresorhus",
      description: "A curated list of delightful Node.js packages and resources",
      stars: "50k+",
      topics: ["nodejs", "awesome", "backend", "npm"],
      url: "https://github.com/sindresorhus/awesome-nodejs"
    },
    {
      name: "frontend-dev-bookmarks",
      owner: "dypsilon",
      description: "Manually curated collection of resources for frontend web developers",
      stars: "30k+",
      topics: ["frontend", "bookmarks", "resources", "web"],
      url: "https://github.com/dypsilon/frontend-dev-bookmarks"
    }
  ],
  "Data Science": [
    {
      name: "awesome-machine-learning",
      owner: "josephmisiti",
      description: "A curated list of awesome Machine Learning frameworks, libraries and software",
      stars: "60k+",
      topics: ["machine-learning", "awesome", "ai", "data-science"],
      url: "https://github.com/josephmisiti/awesome-machine-learning"
    },
    {
      name: "awesome-python-data-science",
      owner: "krzjoa",
      description: "Probably the best curated list of data science software in Python",
      stars: "3k+",
      topics: ["python", "data-science", "pandas", "numpy"],
      url: "https://github.com/krzjoa/awesome-python-data-science"
    },
    {
      name: "awesome-datascience",
      owner: "academic",
      description: "An awesome Data Science repository to learn and apply for real world problems",
      stars: "20k+",
      topics: ["data-science", "awesome", "learning", "resources"],
      url: "https://github.com/academic/awesome-datascience"
    },
    {
      name: "awesome-deep-learning",
      owner: "ChristosChristofidis",
      description: "A curated list of awesome Deep Learning tutorials, projects and communities",
      stars: "20k+",
      topics: ["deep-learning", "neural-networks", "tensorflow", "pytorch"],
      url: "https://github.com/ChristosChristofidis/awesome-deep-learning"
    }
  ],
  "DevOps & Tools": [
    {
      name: "awesome-devops",
      owner: "devops",
      description: "A curated list of awesome DevOps tools, resources and references",
      stars: "5k+",
      topics: ["devops", "tools", "automation", "ci-cd"],
      url: "https://github.com/devops/awesome-devops"
    },
    {
      name: "awesome-docker",
      owner: "veggiemonk",
      description: "A curated list of Docker resources and projects",
      stars: "25k+",
      topics: ["docker", "containers", "devops", "deployment"],
      url: "https://github.com/veggiemonk/awesome-docker"
    },
    {
      name: "awesome-kubernetes",
      owner: "ramitsurana",
      description: "A curated list for awesome kubernetes sources",
      stars: "15k+",
      topics: ["kubernetes", "orchestration", "containers", "devops"],
      url: "https://github.com/ramitsurana/awesome-kubernetes"
    },
    {
      name: "awesome-aws",
      owner: "donnemartin",
      description: "A curated list of awesome Amazon Web Services (AWS) libraries, open source repos, guides, blogs, and other resources",
      stars: "10k+",
      topics: ["aws", "cloud", "infrastructure", "serverless"],
      url: "https://github.com/donnemartin/awesome-aws"
    }
  ]
};

export default function LearningResourcesCarousel({ resources = [] }) {
  const autoplay = React.useRef(Autoplay({ delay: 3000, stopOnInteraction: true }))
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const renderGitHubRepo = (repo, index) => (
    <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-l-blue-500 dark:border-l-blue-400 bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
              <Github className="h-5 w-5 text-gray-600 dark:text-slate-400" />
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {repo.owner}/{repo.name}
              </a>
            </CardTitle>
            <CardDescription className="mt-2 text-sm text-gray-600 dark:text-slate-300">
              {repo.description}
            </CardDescription>
          </div>
          <ExternalLink className="h-4 w-4 text-gray-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" />
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-slate-400">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="font-medium">{repo.stars}</span>
            </div>
            <div className="flex items-center gap-1">
              <GitFork className="h-4 w-4 text-blue-500 dark:text-blue-400" />
              <span>Forks</span>
            </div>
          </div>

          {/* Topics */}
          <div className="flex flex-wrap gap-1">
            {repo.topics.slice(0, 4).map((topic, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs bg-gray-100 dark:bg-slate-600 text-gray-700 dark:text-slate-200">
                {topic}
              </Badge>
            ))}
            {repo.topics.length > 4 && (
              <Badge variant="outline" className="text-xs border-gray-300 dark:border-slate-600 text-gray-600 dark:text-slate-300">
                +{repo.topics.length - 4} more
              </Badge>
            )}
          </div>

          {/* Action Button */}
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full mt-3 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700"
            onClick={() => window.open(repo.url, '_blank')}
          >
            <Github className="h-4 w-4 mr-2" />
            View Repository
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderRegularResource = (res, idx) => {
    const getDifficultyColor = (difficulty) => {
      switch (difficulty?.toLowerCase()) {
        case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
        case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
        case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      }
    };

    const getTypeIcon = (type) => {
      switch (type?.toLowerCase()) {
        case 'course': return <GraduationCap className="h-4 w-4" />;
        case 'website': return <Globe className="h-4 w-4" />;
        case 'book': return <BookOpen className="h-4 w-4" />;
        case 'tutorial': return <Code className="h-4 w-4" />;
        case 'software': return <Zap className="h-4 w-4" />;
        default: return <BookOpen className="h-4 w-4" />;
      }
    };

    return (
      <Card key={idx} className="h-full hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border-l-4 border-l-green-500 dark:border-l-green-400 bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg font-bold text-gray-900 dark:text-slate-100 flex items-center gap-2">
                {getTypeIcon(res.type)}
          {res.link ? (
            <a
              href={res.link}
              target="_blank"
              rel="noopener noreferrer"
                    className="hover:text-green-600 dark:hover:text-green-400 transition-colors"
            >
              {res.name}
            </a>
          ) : (
            res.name
          )}
        </CardTitle>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {res.type}
                </Badge>
                {res.difficulty && (
                  <Badge className={getDifficultyColor(res.difficulty)}>
                    {res.difficulty}
                  </Badge>
                )}
              </div>
            </div>
            {res.link && (
              <ExternalLink className="h-4 w-4 text-gray-400 dark:text-slate-500 hover:text-green-600 dark:hover:text-green-400 transition-colors" />
            )}
          </div>
      </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed mb-3">
          {res.description}
        </p>
          {res.link && (
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700"
              onClick={() => window.open(res.link, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Visit Resource
            </Button>
          )}
      </CardContent>
    </Card>
  );
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
          📚 Recommended Learning Resources
        </h2>
        <p className="text-gray-600 dark:text-slate-300">
          Curated GitHub repositories and learning materials for your career path
        </p>
      </div>

      <Tabs defaultValue="github" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="github" className="flex items-center gap-2">
            <Github className="h-4 w-4" />
            GitHub Repositories
          </TabsTrigger>
          <TabsTrigger value="courses" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Courses & Tutorials
          </TabsTrigger>
        </TabsList>

        <TabsContent value="github" className="space-y-6">
          {Object.entries(githubRepos).map(([category, repos]) => (
            <div key={category} className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-1 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 capitalize">
                  {category} Resources
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repos.map((repo, index) => renderGitHubRepo(repo, index))}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="courses" className="space-y-6">
          {resources && resources.length > 0 ? (
          <div className="relative w-full">
            <Carousel
              loop
              plugins={[autoplay.current]}
              className="relative w-full overflow-visible px-4 min-h-[280px]"
            >
              <CarouselContent className="flex gap-4">
                  {resources.map((res, idx) => (
                  <CarouselItem
                    key={idx}
                    className="flex-none sm:basis-full md:basis-1/2 lg:basis-1/3 px-2"
                  >
                    {renderRegularResource(res, idx)}
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* Arrows */}
              <div className="absolute inset-y-0 left-0 flex items-center">
                <CarouselPrevious className="z-20 p-2 bg-white/70 dark:bg-black/50 rounded-full shadow hover:bg-white dark:hover:bg-black transition" />
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center">
                <CarouselNext className="z-20 p-2 bg-white/70 dark:bg-black/50 rounded-full shadow hover:bg-white dark:hover:bg-black transition" />
              </div>
            </Carousel>
          </div>
          ) : (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <BookOpen className="h-16 w-16 text-gray-400 dark:text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                  No Custom Resources Yet
                </h3>
                <p className="text-gray-600 dark:text-slate-300 mb-4">
                  Get personalized learning resources by entering your skills and getting career advice!
                </p>
                <Button 
                  variant="outline"
                  onClick={() => document.querySelector('input[type="text"]')?.focus()}
                  className="border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Get Career Advice
                </Button>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Quick Access Section */}
      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800/50 dark:to-slate-700/50 rounded-lg border border-blue-200 dark:border-slate-600 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-900 dark:text-slate-100">
          <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          Quick Access
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            variant="outline" 
            className="h-auto p-4 flex flex-col items-start gap-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700"
            onClick={() => window.open('https://github.com/topics/awesome', '_blank')}
          >
            <Github className="h-5 w-5 text-gray-600 dark:text-slate-400" />
            <div className="text-left">
              <div className="font-medium">Awesome Lists</div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Browse all awesome repositories</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-auto p-4 flex flex-col items-start gap-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700"
            onClick={() => window.open('https://github.com/topics/learning', '_blank')}
          >
            <BookOpen className="h-5 w-5 text-green-600 dark:text-green-400" />
            <div className="text-left">
              <div className="font-medium">Learning Resources</div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Educational repositories</div>
            </div>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-auto p-4 flex flex-col items-start gap-2 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700"
            onClick={() => window.open('https://github.com/topics/tutorial', '_blank')}
          >
            <Code className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <div className="text-left">
              <div className="font-medium">Tutorials</div>
              <div className="text-xs text-gray-500 dark:text-slate-400">Step-by-step guides</div>
            </div>
          </Button>
        </div>
      </div>
    </div>
  )
}
