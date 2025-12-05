import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import GameRating from '@/components/GameRating';

interface GameCardProps {
  title: string;
  image: string;
  genre: string;
  rating: number;
  players: string;
  releaseDate: string;
  description: string;
}

interface RatingData {
  totalRating: number;
  count: number;
}

export default function GameCard({ title, image, genre, rating, players, releaseDate, description }: GameCardProps) {
  const [averageRating, setAverageRating] = useState(rating);
  const [totalRatings, setTotalRatings] = useState(0);
  const gameId = title.replace(/\s+/g, '-').toLowerCase();

  useEffect(() => {
    // localStorage에서 모든 사용자의 평점 정보 불러오기
    const allRatings = JSON.parse(localStorage.getItem('allGameRatings') || '{}');
    
    if (allRatings[gameId]) {
      const ratingData: RatingData = allRatings[gameId];
      const avg = ratingData.count > 0 ? ratingData.totalRating / ratingData.count : rating;
      setAverageRating(avg);
      setTotalRatings(ratingData.count);
    }
  }, [gameId, rating, title]);

  const handleRatingChange = (newRating: number) => {
    // 모든 평점 데이터 가져오기
    const allRatings = JSON.parse(localStorage.getItem('allGameRatings') || '{}');
    
    // 현재 게임의 평점 데이터
    const currentRating: RatingData = allRatings[gameId] || { totalRating: 0, count: 0 };
    
    // 새로운 평점 추가
    currentRating.totalRating += newRating;
    currentRating.count += 1;
    
    // 업데이트된 데이터 저장
    allRatings[gameId] = currentRating;
    localStorage.setItem('allGameRatings', JSON.stringify(allRatings));
    
    // 평균 계산 및 상태 업데이트
    const newAverage = currentRating.totalRating / currentRating.count;
    setAverageRating(newAverage);
    setTotalRatings(currentRating.count);
  };

  return (
    <Card className="bg-slate-800 border-slate-700 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
          {genre}
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-yellow-400 font-bold">{averageRating.toFixed(1)}</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${star <= Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <span className="text-gray-500 text-sm">({totalRatings})</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
          <span>{players}</span>
          <span>{releaseDate}</span>
        </div>
        
        <div className="border-t border-slate-700 pt-3">
          <p className="text-gray-400 text-xs mb-2">이 게임을 평가해주세요:</p>
          <GameRating 
            gameId={gameId} 
            onRatingChange={handleRatingChange}
          />
        </div>
      </CardContent>
    </Card>
  );
}