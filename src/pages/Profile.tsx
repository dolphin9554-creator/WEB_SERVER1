import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { User, Mail, Calendar, MessageSquare, Eye, Award } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar: string;
  category: string;
  createdAt: string;
  replies: number;
  views: number;
  likes: number;
}

export default function Profile() {
  const { user } = useAuth();
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalLikes: 0
  });

  useEffect(() => {
    if (user) {
      // 사용자의 게시글 가져오기
      const savedPosts = localStorage.getItem('gamePosts');
      if (savedPosts) {
        const posts: Post[] = JSON.parse(savedPosts);
        const myPosts = posts.filter((post: Post) => post.author === user.username);
        setUserPosts(myPosts);
        
        // 통계 계산
        const totalViews = myPosts.reduce((sum: number, post: Post) => sum + post.views, 0);
        const totalLikes = myPosts.reduce((sum: number, post: Post) => sum + post.likes, 0);
        
        setStats({
          totalPosts: myPosts.length,
          totalViews,
          totalLikes
        });
      }
    }
  }, [user]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-8 text-center">
            <p className="text-white">로그인이 필요합니다.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 프로필 정보 */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  <AvatarImage src={user.avatar} alt={user.username} />
                  <AvatarFallback className="text-2xl">
                    {user.username.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-2xl text-white">{user.username}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-gray-300">
                  <Mail className="h-4 w-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <Calendar className="h-4 w-4" />
                  <span>가입일: {formatDate(user.joinDate)}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <User className="h-4 w-4" />
                  <Badge variant="secondary" className="bg-purple-600 text-white">
                    활성 회원
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* 활동 통계 */}
            <Card className="bg-slate-800 border-slate-700 mt-6">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  활동 통계
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">작성한 글</span>
                  <span className="text-white font-semibold">{stats.totalPosts}개</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">총 조회수</span>
                  <span className="text-white font-semibold">{stats.totalViews.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">받은 좋아요</span>
                  <span className="text-white font-semibold">{stats.totalLikes}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 내 게시글 */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  내가 작성한 글
                </CardTitle>
              </CardHeader>
              <CardContent>
                {userPosts.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-400">작성한 게시글이 없습니다.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userPosts.map((post: Post) => (
                      <div key={post.id} className="border-b border-slate-700 pb-4 last:border-b-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <Badge variant="secondary" className="bg-purple-600 text-white text-xs">
                                {post.category}
                              </Badge>
                              <span className="text-gray-400 text-sm">
                                {formatDate(post.createdAt)}
                              </span>
                            </div>
                            <h3 className="text-white font-medium hover:text-cyan-400 cursor-pointer">
                              {post.title}
                            </h3>
                            <p className="text-gray-300 text-sm mt-1 line-clamp-2">
                              {post.content}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <MessageSquare className="h-3 w-3" />
                            <span>{post.replies}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="h-3 w-3" />
                            <span>{post.views}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}