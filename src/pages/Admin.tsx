import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { Plus, MessageSquare, Eye, ThumbsUp, Trash2, Shield, Users, FileText, UserCog } from 'lucide-react';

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
  isOfficial?: boolean;
}

interface UserData {
  id: string;
  username: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
  joinDate: string;
  password: string;
}

export default function Admin() {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [users, setUsers] = useState<UserData[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: '공지사항',
    isOfficial: true
  });

  const categories = ['공지사항', '이벤트', '업데이트', '자유게시판', '공략게시판', '리뷰게시판', '질문게시판'];

  useEffect(() => {
    if (!isAdmin()) {
      toast.error('관리자 권한이 필요합니다.');
      navigate('/');
      return;
    }

    loadData();
  }, [isAdmin, navigate]);

  const loadData = () => {
    // 게시글 불러오기
    const savedPosts = localStorage.getItem('gamePosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }

    // 사용자 목록 불러오기
    const savedUsers = localStorage.getItem('gameUsers');
    if (savedUsers) {
      const allUsers: UserData[] = JSON.parse(savedUsers);
      setUsers(allUsers);
    }
  };

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.content) {
      toast.error('제목과 내용을 입력해주세요.');
      return;
    }

    const post: Post = {
      id: Date.now().toString(),
      title: newPost.title,
      content: newPost.content,
      author: user?.username || '관리자',
      authorAvatar: user?.avatar || '',
      category: newPost.category,
      createdAt: new Date().toISOString(),
      replies: 0,
      views: 0,
      likes: 0,
      isOfficial: newPost.isOfficial
    };

    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('gamePosts', JSON.stringify(updatedPosts));

    setNewPost({ title: '', content: '', category: '공지사항', isOfficial: true });
    setIsDialogOpen(false);
    toast.success('게시글이 작성되었습니다!');
  };

  const handleDeletePost = (postId: string) => {
    const updatedPosts = posts.filter(post => post.id !== postId);
    setPosts(updatedPosts);
    localStorage.setItem('gamePosts', JSON.stringify(updatedPosts));
    toast.success('게시글이 삭제되었습니다.');
  };

  const handleDeleteUser = (userId: string) => {
    // 관리자 자신은 삭제할 수 없음
    if (userId === user?.id) {
      toast.error('자신의 계정은 삭제할 수 없습니다.');
      return;
    }

    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('gameUsers', JSON.stringify(updatedUsers));
    
    setDeleteUserId(null);
    toast.success('사용자가 삭제되었습니다.');
  };

  const handleChangeUserRole = (userId: string, newRole: 'user' | 'admin') => {
    // 관리자 자신의 역할은 변경할 수 없음
    if (userId === user?.id) {
      toast.error('자신의 역할은 변경할 수 없습니다.');
      return;
    }

    const updatedUsers = users.map(u => 
      u.id === userId ? { ...u, role: newRole } : u
    );
    
    setUsers(updatedUsers);
    localStorage.setItem('gameUsers', JSON.stringify(updatedUsers));
    toast.success(`사용자 역할이 ${newRole === 'admin' ? '관리자' : '일반 사용자'}로 변경되었습니다.`);
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return '방금 전';
    if (diffInHours < 24) return `${diffInHours}시간 전`;
    return `${Math.floor(diffInHours / 24)}일 전`;
  };

  if (!isAdmin()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">관리자 패널</h1>
          </div>
        </div>

        <Tabs defaultValue="posts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800">
            <TabsTrigger value="posts" className="text-white">게시글 관리</TabsTrigger>
            <TabsTrigger value="users" className="text-white">사용자 관리</TabsTrigger>
            <TabsTrigger value="stats" className="text-white">통계</TabsTrigger>
          </TabsList>

          {/* 게시글 관리 탭 */}
          <TabsContent value="posts" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">게시글 관리</h2>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700">
                    <Plus className="h-4 w-4 mr-2" />
                    공지사항 작성
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>관리자 게시글 작성</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">카테고리</label>
                      <Select value={newPost.category} onValueChange={(value) => setNewPost({...newPost, category: value})}>
                        <SelectTrigger className="bg-slate-700 border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">제목</label>
                      <Input
                        placeholder="제목을 입력하세요"
                        value={newPost.title}
                        onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                        className="bg-slate-700 border-slate-600"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">내용</label>
                      <Textarea
                        placeholder="내용을 입력하세요"
                        value={newPost.content}
                        onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                        className="bg-slate-700 border-slate-600 min-h-[200px]"
                      />
                    </div>
                    <Button onClick={handleCreatePost} className="w-full bg-gradient-to-r from-yellow-600 to-orange-600">
                      게시글 작성
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {posts.length === 0 ? (
                <Card className="bg-slate-800 border-slate-700">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-400">게시글이 없습니다.</p>
                  </CardContent>
                </Card>
              ) : (
                posts.map((post) => (
                  <Card key={post.id} className="bg-slate-800 border-slate-700">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge 
                              variant="secondary" 
                              className={post.isOfficial ? "bg-yellow-600 text-white" : "bg-purple-600 text-white"}
                            >
                              {post.category}
                            </Badge>
                            {post.isOfficial && (
                              <Badge variant="secondary" className="bg-red-600 text-white">
                                공식
                              </Badge>
                            )}
                            <span className="text-gray-400 text-sm">{formatTimeAgo(post.createdAt)}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-white mb-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                            {post.content}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={post.authorAvatar} />
                                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <span className="text-gray-400 text-sm">{post.author}</span>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-400">
                              <div className="flex items-center space-x-1">
                                <MessageSquare className="h-4 w-4" />
                                <span>{post.replies}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{post.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <ThumbsUp className="h-4 w-4" />
                                <span>{post.likes}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeletePost(post.id)}
                          className="ml-4"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* 사용자 관리 탭 */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">사용자 관리</h2>
              <p className="text-gray-400 text-sm">총 {users.length}명의 사용자</p>
            </div>
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {users.length === 0 ? (
                    <p className="text-center text-gray-400 py-8">등록된 사용자가 없습니다.</p>
                  ) : (
                    users.map((userData: UserData) => (
                      <div key={userData.id} className="flex items-center justify-between p-4 border border-slate-700 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={userData.avatar} />
                            <AvatarFallback>{userData.username.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center space-x-2">
                              <p className="text-white font-medium">{userData.username}</p>
                              <Badge 
                                variant="secondary" 
                                className={userData.role === 'admin' ? "bg-yellow-600 text-white" : "bg-blue-600 text-white"}
                              >
                                {userData.role === 'admin' ? '관리자' : '사용자'}
                              </Badge>
                              {userData.id === user?.id && (
                                <Badge variant="secondary" className="bg-green-600 text-white">
                                  본인
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-400 text-sm">{userData.email}</p>
                            <p className="text-gray-500 text-xs">
                              가입일: {new Date(userData.joinDate).toLocaleDateString('ko-KR')}
                            </p>
                          </div>
                        </div>
                        {userData.id !== user?.id && (
                          <div className="flex items-center space-x-2">
                            <Select 
                              value={userData.role} 
                              onValueChange={(value: 'user' | 'admin') => handleChangeUserRole(userData.id, value)}
                            >
                              <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="user">사용자</SelectItem>
                                <SelectItem value="admin">관리자</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => setDeleteUserId(userData.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 통계 탭 */}
          <TabsContent value="stats" className="space-y-6">
            <h2 className="text-2xl font-bold text-white">사이트 통계</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-800 to-blue-900 border-blue-700 text-white">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                  <div className="text-2xl font-bold">{users.length}</div>
                  <div className="text-blue-300">총 사용자</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-green-800 to-green-900 border-green-700 text-white">
                <CardContent className="p-6 text-center">
                  <FileText className="h-8 w-8 mx-auto mb-2 text-green-400" />
                  <div className="text-2xl font-bold">{posts.length}</div>
                  <div className="text-green-300">총 게시글</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-purple-800 to-purple-900 border-purple-700 text-white">
                <CardContent className="p-6 text-center">
                  <Shield className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                  <div className="text-2xl font-bold">{posts.filter(p => p.isOfficial).length}</div>
                  <div className="text-purple-300">공식 게시글</div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">최근 가입 사용자</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {users
                    .sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime())
                    .slice(0, 5)
                    .map((userData) => (
                      <div key={userData.id} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={userData.avatar} />
                            <AvatarFallback>{userData.username.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-white text-sm font-medium">{userData.username}</p>
                            <p className="text-gray-400 text-xs">{userData.email}</p>
                          </div>
                        </div>
                        <span className="text-gray-400 text-xs">
                          {new Date(userData.joinDate).toLocaleDateString('ko-KR')}
                        </span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* 사용자 삭제 확인 다이얼로그 */}
      <AlertDialog open={deleteUserId !== null} onOpenChange={() => setDeleteUserId(null)}>
        <AlertDialogContent className="bg-slate-800 border-slate-700 text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>사용자 삭제 확인</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              이 사용자를 정말 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-700 text-white hover:bg-slate-600">
              취소
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => deleteUserId && handleDeleteUser(deleteUserId)}
              className="bg-red-600 hover:bg-red-700"
            >
              삭제
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}