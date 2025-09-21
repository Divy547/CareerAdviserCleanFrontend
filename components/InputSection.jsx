import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Send, Sparkles } from "lucide-react";

export default function InputSection({ inputValue, setInputValue, handleClick, loading }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading && inputValue.trim()) {
      handleClick();
    }
  };

  return (
    <div className="w-full">
      <div className="relative">
        <Input
          type="text"
          placeholder="e.g., I know Python, React, and want to work in AI/ML..."
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          value={inputValue}
          className="w-full h-12 text-lg pr-24 border-2 focus:border-blue-500 dark:focus:border-blue-400 transition-colors bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-600 text-gray-900 dark:text-slate-100 placeholder-gray-500 dark:placeholder-slate-400"
          disabled={loading}
        />
        <Button 
          onClick={handleClick} 
          disabled={loading || !inputValue.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 px-4 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500 hover:from-blue-700 hover:to-purple-700 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Get Advice
            </>
          )}
        </Button>
      </div>
      <p className="text-sm text-gray-500 dark:text-slate-400 mt-2 text-center">
        Describe your skills, experience, and career goals for personalized recommendations
      </p>
    </div>
  );
}
