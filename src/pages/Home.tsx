import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import GameCard from '@/components/GameCard';
import { TrendingUp, MessageSquare, Users, Star } from 'lucide-react';

export default function Home() {
  const { isAdmin } = useAuth();
  const [featuredGames] = useState([
    {
      title: "사이버펑크 2077",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
      genre: "RPG",
      rating: 4.2,
      players: "싱글플레이",
      releaseDate: "2020",
      description: "미래 도시 나이트 시티를 배경으로 한 오픈월드 액션 RPG"
    },
    {
      title: "발로란트",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop",
      genre: "FPS",
      rating: 4.5,
      players: "5v5",
      releaseDate: "2020",
      description: "전술적 팀 기반 1인칭 슈팅 게임"
    },
    {
      title: "리그 오브 레전드",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
      genre: "MOBA",
      rating: 4.3,
      players: "5v5",
      releaseDate: "2009",
      description: "전 세계에서 가장 인기 있는 MOBA 게임"
    }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* 히어로 섹션 */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            GameHub
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            게이머들이 모이는 곳, 최신 게임 정보와 공략을 공유하세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <Link to="/board">게시판 둘러보기</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white">
              <Link to="/register">지금 가입하기</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-20">
        {/* 통계 섹션 */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <Card className="bg-gradient-to-br from-purple-800 to-purple-900 border-purple-700 text-white">
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-purple-400" />
              <div className="text-2xl font-bold">0</div>
              <div className="text-purple-300">활성 유저</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-blue-800 to-blue-900 border-blue-700 text-white">
            <CardContent className="p-6 text-center">
              <MessageSquare className="h-8 w-8 mx-auto mb-2 text-blue-400" />
              <div className="text-2xl font-bold">0</div>
              <div className="text-blue-300">게시글</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-800 to-green-900 border-green-700 text-white">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-400" />
              <div className="text-2xl font-bold">0</div>
              <div className="text-green-300">오늘 새 글</div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-800 to-orange-900 border-yellow-700 text-white">
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">0.0</div>
              <div className="text-yellow-300">평균 평점</div>
            </CardContent>
          </Card>
        </section>

        {/* 추천 게임 섹션 */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            🔥 인기 게임
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGames.map((game, index) => (
              <GameCard key={index} {...game} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}