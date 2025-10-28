import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { MousePointer, Brain, MessageCircle, Heart, Lightbulb } from "lucide-react";

interface JourneyStageProps {
  stage: string;
  doing: string;
  thinking: string;
  saying: string;
  feeling: string;
  opportunities: string;
  color: string;
}

const getFeelingColor = (feeling: string): string => {
  const lowerFeeling = feeling.toLowerCase();
  if (lowerFeeling.includes('motivated') || lowerFeeling.includes('confident') || lowerFeeling.includes('happy')) {
    return 'bg-green-100 text-green-800 border-green-300';
  }
  if (lowerFeeling.includes('hopeful') || lowerFeeling.includes('pleased') || lowerFeeling.includes('satisfied')) {
    return 'bg-blue-100 text-blue-800 border-blue-300';
  }
  if (lowerFeeling.includes('uncertain') || lowerFeeling.includes('pressured')) {
    return 'bg-yellow-100 text-yellow-800 border-yellow-300';
  }
  if (lowerFeeling.includes('relieved')) {
    return 'bg-purple-100 text-purple-800 border-purple-300';
  }
  return 'bg-gray-100 text-gray-800 border-gray-300';
};

export function JourneyStage({ stage, doing, thinking, saying, feeling, opportunities, color }: JourneyStageProps) {
  return (
    <Card className="h-full border-2 transition-all hover:shadow-lg">
      <CardHeader className={`${color} pb-4`}>
        <CardTitle className="text-center">{stage}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="flex items-start gap-3">
          <MousePointer className="w-5 h-5 mt-1 text-blue-600 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-600 mb-1">Doing</p>
            <p className="text-sm">{doing}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <Brain className="w-5 h-5 mt-1 text-purple-600 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-600 mb-1">Thinking</p>
            <p className="text-sm italic">{thinking}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <MessageCircle className="w-5 h-5 mt-1 text-orange-600 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-600 mb-1">Saying</p>
            <p className="text-sm">"{saying}"</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <Heart className="w-5 h-5 mt-1 text-red-600 flex-shrink-0" />
          <div className="w-full">
            <p className="text-sm text-gray-600 mb-2">Feeling</p>
            <Badge className={`${getFeelingColor(feeling)} border`} variant="outline">
              {feeling}
            </Badge>
          </div>
        </div>
        
        <div className="flex items-start gap-3 pt-2 border-t">
          <Lightbulb className="w-5 h-5 mt-1 text-yellow-600 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-600 mb-1">Opportunity</p>
            <p className="text-sm">{opportunities}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
