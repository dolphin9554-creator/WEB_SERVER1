import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

interface GameRatingProps {
  gameId: string;
  onRatingChange?: (rating: number) => void;
}

export default function GameRating({ gameId, onRatingChange }: GameRatingProps) {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  useEffect(() => {
    if (!user) return;
    
    // 사용자별 평점 기록 확인
    const userRatings = JSON.parse(localStorage.getItem('userGameRatings') || '{}');
    const userKey = `${user.id}_${gameId}`;
    
    if (userRatings[userKey]) {
      setRating(userRatings[userKey]);
      setHasRated(true);
    }
  }, [user, gameId]);

  const handleRating = (value: number) => {
    if (!user) {
      toast.error('로그인이 필요합니다.');
      return;
    }

    if (hasRated) {
      toast.info('이미 평가하셨습니다.');
      return;
    }

    setRating(value);
    setHasRated(true);
    
    // 사용자별 평점 기록 저장
    const userRatings = JSON.parse(localStorage.getItem('userGameRatings') || '{}');
    const userKey = `${user.id}_${gameId}`;
    userRatings[userKey] = value;
    localStorage.setItem('userGameRatings', JSON.stringify(userRatings));
    
    if (onRatingChange) {
      onRatingChange(value);
    }
    
    toast.success(`${value}점으로 평가했습니다!`);
  };

  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-5 h-5 transition-colors ${
            hasRated 
              ? star <= rating 
                ? 'text-yellow-400 fill-yellow-400 cursor-not-allowed' 
                : 'text-gray-600 cursor-not-allowed'
              : star <= (hoverRating || rating)
                ? 'text-yellow-400 fill-yellow-400 cursor-pointer'
                : 'text-gray-300 cursor-pointer'
          }`}
          onClick={() => !hasRated && handleRating(star)}
          onMouseEnter={() => !hasRated && setHoverRating(star)}
          onMouseLeave={() => !hasRated && setHoverRating(0)}
        />
      ))}
      <span className="ml-2 text-sm text-gray-300">
        {hasRated ? `평가 완료 (${rating}점)` : user ? '별점을 선택하세요' : '로그인 후 평가'}
      </span>
    </div>
  );
}