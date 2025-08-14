import styled from 'styled-components';
import useAuth from '../Auth';
import { useState } from 'react';

import { FcGoogle } from "react-icons/fc";
import './AuthCSS/SignUpForm.css';

interface SignUpFormProps {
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

export const SignUpForm = ({error, setError}: SignUpFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [nickname, setNickname] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    const { signup, loading } = useAuth(); 

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); // 폼 제출 시 에러 초기화

        // 유효성 검사
        if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
            setError('모든 필드를 입력해주세요.');
            return;
        }

        if (password !== confirmPassword) {
            setError('비밀번호가 일치하지 않습니다.');
            return;
        }

        if (password.length < 6) {
            setError('비밀번호는 6자 이상이어야 합니다.');
            return;
        }

        if (nickname.length < 2) {
            setError('닉네임은 2자 이상이어야 합니다.')
            return;
        }

        if (phoneNumber.length < 10 || phoneNumber.length > 11) {
            
        }

        try {
            await signup(email, password, nickname, phoneNumber);
        } catch (error: any) {
            setError(getErrorMessage(error.code));
        }
    };

    const getErrorMessage = (errorCode: string) => {
        switch (errorCode) {
            case 'auth/email-already-in-use':
                return '이미 사용 중인 이메일입니다.';
            case 'auth/weak-password':
                return '비밀번호는 6자 이상이어야 합니다.';
            case 'auth/invalid-email':
                return '유효하지 않은 이메일 형식입니다.';
            default:
                return '회원가입 중 오류가 발생했습니다.';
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
                            placeholder='8 ~ 20자 이내,   대소문자, 숫자, 특수문자 포함'
                            required />
                    </div>
                    <div className='input-container'>
                        <label className='label'>비밀번호 확인</label>
                        <input 
                            className='input' 
                            type="password" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required />
                    </div>
                    <div className='input-container'>
                        <label className='label'>닉네임</label>
                        <input 
                            className='input' 
                            type="text" 
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            required />
                    </div>
                    <div className='input-container'>
                        <label className='label'>전화번호</label>
                        <input 
                            className='input' 
                            type="number" 
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder='-없이 숫자만 입력해주세요.'
                            required />
                    </div>
                </div>
                <div className='submit-container'>
                    <button className='submit-signup' type='submit'>
                        {loading ? '가입 중...' : '회원가입'}
                    </button>
                    <button className='google-signup'>
                        <FcGoogle size={20} />
                        Sign Up with Google
                    </button>
                </div>
                
            </Form>
        </Container>
    )
}