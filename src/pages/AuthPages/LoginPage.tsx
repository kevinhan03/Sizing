import style from 'styled-components'
import { useState } from 'react';

import { LoginForm } from './AuthComponents/LoginForm';
import { SignUpForm } from './AuthComponents/SignUpForm';

const Wrapper = style.div`
    display: flex;
    align-items: center;
    justify-content: center;
`;

const Container = style.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 4rem;
    border-radius: 20px;
    width: 25rem;

`;

const SwitchBtn = style.div`
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: center;
    border: 1px solid lightgray;
    border-bottom: none;
    border-radius: 20px 20px 0 0;
    overflow: auto;
    
    
`;

const SwitchToLogin = style.div<{isActive: boolean}>`
    background-color: ${props => props.isActive ? 'white' : 'lightgray'};
    color: ${props => props.isActive ? 'black' : 'gray'};
    cursor: pointer;
    border-radius: 20px 0 0 0;
    height: 4rem;
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    font-weight: bold;
    transition: background-color 0.3s, color 0.3s;
`;

const SwitchToSignUp = style.div<{isActive: boolean}>`
    background-color: ${props => props.isActive ? 'white' : 'lightgray'};
    color: ${props => props.isActive ? 'black' : 'gray'};
    cursor: pointer;
    border-radius: 0 20px 0 0;
    height: 4rem;
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    font-weight: bold;
    transition: background-color 0.3s, color 0.3s;
`;

const Content = style.div`
    height: 32rem;
    width: 100%;
    border: 1px solid lightgray;
    border-top: none;
    border-radius: 0 0 20px 20px;

`;

export default function LoginPage() {
    const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
    const [error, setError] = useState('');

    const handleTabChange = (tab: 'login' | 'signup') => {
        setActiveTab(tab);
        setError('');
    };

    return (
        <Wrapper>
            <Container>
                <SwitchBtn>
                    <SwitchToLogin
                        isActive={activeTab === 'login'}
                        onClick={() => handleTabChange('login')}
                    >
                        로그인
                    </SwitchToLogin>
                    <SwitchToSignUp
                        isActive={activeTab === 'signup'}
                        onClick={() => handleTabChange('signup')}
                    >
                        회원가입
                    </SwitchToSignUp>
                </SwitchBtn>
                <Content>
                    {activeTab === 'login' ? (
                        <LoginForm error={error} setError={setError} />
                    ) : (
                        <SignUpForm error={error} setError={setError} />
                    )}
                </Content>
            </Container>
        </Wrapper>
    )
} 