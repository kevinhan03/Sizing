import styled from 'styled-components';
import useAuth from '../Auth'; 
import { useState } from 'react';

import { FcGoogle } from "react-icons/fc";
import './AuthCSS/LoginForm.css';

interface LoginFormProps {
    error: string;
    setError: (error: string) => void;
}

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 0 0 20px 20px;
    width: 25rem;
    height: 100%;
`;

const Form = styled.form`
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem;
`;

const ErrorMessage = styled.div`
    color: #dc3545;
    background-color: #f8d7da;
    border: 1px solid #f5c6cb;
    padding: 0.8rem;
    border-radius: 0.4rem;
    font-size: 0.9rem;
    text-align: center;
`;


export const LoginForm = ({ error, setError }: LoginFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const { login, loading } = useAuth(); 

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); 
        
        // 유효성 검사
        if (!email.trim() || !password.trim()) {
            setError('이메일과 비밀번호를 입력해주세요. ');
            return;
        }
        try {
            await login(email, password);
            alert('로그인 성공')
        } catch (error: any) {
            setError(getErrorMessage(error.code));
        }
    };

    // Firebase 에러 메시지 번역
    const getErrorMessage = (errorCode: string) => {
        switch (errorCode) {
            case 'auth/user-not-found':
                return '존재하지 않는 사용자입니다.';
            case 'auth/wrong-password':
                return '비밀번호가 잘못되었습니다.';
            case 'auth/email-already-in-use':
                return '이미 사용 중인 이메일입니다.';
            case 'auth/weak-password':
                return '비밀번호는 6자 이상이어야 합니다.';
            case 'auth/invalid-email':
                return '유효하지 않은 이메일 형식입니다.';
            case 'auth/too-many-requests':
                return '너무 많은 요청이 발생했습니다. 잠시 후 다시 시도해주세요.';
            default:
                return '오류가 발생했습니다. 다시 시도해주세요.';
        }
    };

    return (
        <Container>
            <Form onSubmit={handleSubmit}>
                {error && <ErrorMessage>{error}</ErrorMessage>}

                <div className='input-wrapper'>
                    <div className='input-container'>
                        <label className='label'>이메일 주소</label>
                        <input 
                            className='input' 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required />
                    </div>
                    <div className='input-container'>
                        <label className='label'>비밀번호</label>
                        <input 
                            className='input' 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={6}
                            required />
                    </div>
                </div>
                <div className='submit-container'>
                    <button className='submit-login' type='submit' disabled={loading}>
                        {loading ? '로그인 중...' : '로그인'}
                    </button>
                    <button className='google-login'>
                        <FcGoogle size={20} />
                        Sign in with Google
                    </button>
                </div>
                <div className='find-container'>
                    <button className='find'>아이디 찾기</button>
                    <button className='find'>비밀번호 찾기</button>
                </div>
            </Form>
        </Container>
    )
}