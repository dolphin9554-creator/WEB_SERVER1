import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  joinDate: string;
  role: 'user' | 'admin';
}

interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAdmin: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 로컬스토리지에서 사용자 정보 불러오기
    const savedUser = localStorage.getItem('gameUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // 기본 관리자 계정 생성
    const users: StoredUser[] = JSON.parse(localStorage.getItem('gameUsers') || '[]');
    const adminExists = users.some(u => u.role === 'admin');
    
    if (!adminExists) {
      const adminUser: StoredUser = {
        id: 'admin-1',
        username: '관리자',
        email: 'admin@gamehub.com',
        password: 'admin123',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
        joinDate: new Date().toISOString(),
        role: 'admin'
      };
      users.push(adminUser);
      localStorage.setItem('gameUsers', JSON.stringify(users));
    }
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // 로컬스토리지에서 사용자 찾기
    const users: StoredUser[] = JSON.parse(localStorage.getItem('gameUsers') || '[]');
    const foundUser = users.find((u: StoredUser) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('gameUser', JSON.stringify(userWithoutPassword));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // 기존 사용자들 가져오기
    const users: StoredUser[] = JSON.parse(localStorage.getItem('gameUsers') || '[]');
    
    // 이메일 중복 체크
    if (users.some((u: StoredUser) => u.email === email)) {
      setIsLoading(false);
      return false;
    }
    
    // 새 사용자 생성
    const newUser: StoredUser = {
      id: Date.now().toString(),
      username,
      email,
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      joinDate: new Date().toISOString(),
      role: 'user'
    };
    
    users.push(newUser);
    localStorage.setItem('gameUsers', JSON.stringify(users));
    
    // 자동 로그인
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('gameUser', JSON.stringify(userWithoutPassword));
    
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('gameUser');
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};