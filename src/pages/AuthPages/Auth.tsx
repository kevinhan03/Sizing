import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User
} from 'firebase/auth';
import { auth, firestore } from '../../../firebase'; // firebase 설정 파일에서 auth 가져오기
import { doc, setDoc, getDoc } from 'firebase/firestore';

// 사용자 프로필 타입 정의
interface UserProfile {
    uid: string;
    email: string;
    nickname: string;
    phoneNumber: string;
    createAt: Date;
}

// context 타입 정의
type AuthContextType = {
    user: User | null;
    userProfile: UserProfile | null;
    isLoggedIn: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, password: string, nickname: string, phoneNumber: string) => Promise<void>;
    logout: () => Promise<void>;
    loading: boolean;
};

// context 생성
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// provider 컴포넌트
export const AuthProvider = ({ children }:  { children: ReactNode}) => {
    const [user, setUser ] = useState<User | null>(null) ; // 다른 페이지들 코드 짜는 동안만 true로 설정, 실제로는 false로 시작해야함.
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);  // 초기 로딩 상태

/// firebase auth 상태 변경 감지
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            setUser(firebaseUser);
            
            if (firebaseUser) {
                // 사용자가 로그인되어 있으면 firestore에서 프로필 정보 가져오기
                try {
                    const userDoc = await getDoc(doc(firestore, 'users', firebaseUser.uid));
                    if (userDoc.exists()) {
                        setUserProfile(userDoc.data() as UserProfile);
                    }
                } catch (error) {
                    console.error('사용자 프로필 로드 실패:', error);
                }
            } else {
                setUserProfile(null);
            }
            setLoading(false); // 로딩 완료되었으므로 false로 설정
        });
        // cleanup 함수
        return () => unsubscribe();
    }, []);


    // 회원가입 함수
    const signup = async (email: string, password: string, nickname: string, phoneNumber: string) => {
        try {
            setLoading(true);
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const newUser = userCredential.user;
            
            // firestore에 사용자 프로필 저장
            const userProfile: UserProfile = {
                uid: newUser.uid,
                email: newUser.email!,
                nickname,
                phoneNumber,
                createAt: new Date()
            };
            await setDoc(doc(firestore, 'users', newUser.uid), userProfile);
            setUserProfile(userProfile);
            console.log('회원가입 성공:', newUser.email);
            //firebase onAuthStateChanged가 자동으로 user state를 업데이트함

        } catch (error: any) {
            console.error('회원가입 실패:', error.message);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // 로그인 함수
    const login = async (email: string, password: string) => {
        try {
            setLoading(true);
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log('로그인 성공:', userCredential.user.email);
        } catch (error: any) {
            console.error('로그인 실패:', error.message);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    // 로그아웃 함수
    const logout = async () => {
        try {
            setLoading(true);
            await signOut(auth);
            console.log('로그아웃 성공');
        } catch (error: any) {
            console.error('로그아웃 실패:', error.message);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        userProfile,
        isLoggedIn: !!user, // user가 존재하면 true, null이면 false
        login,
        signup,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// custom hook
export default function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};