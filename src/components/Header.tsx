import styled from 'styled-components';
import useAuth  from '../pages/AuthPages/Auth';
import { useNavigate } from 'react-router-dom';

import { CiSearch } from "react-icons/ci";
import { CiCirclePlus } from "react-icons/ci";



const HeaderContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 5rem;
    background-color: #8B7C7C
`;

const TitleContainer = styled.div`
    display: flex;
    align-items: center;
    padding-left: 6rem;
    font-size: 2.3rem;
    font-weight: bold;
    color: white;
    cursor: pointer;
    
`;

const Title = styled.h1`
    letter-spacing: 0.3rem;
    
`;

const MenuContainer = styled.div`
    display: flex;
    align-items: center;
    padding-right: 8rem;
    gap: 1.5rem;
`;

const ProfileBtn = styled.div`
    color: white;
    cursor: pointer;
    font-size: 0.8rem;
`;

const MoveToAddBtn = styled.button`
    background-color: transparent;
    border: none;
    color: white;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
`;

const MoveToSearchBtn = styled.button`
    background-color: transparent;
    border: none;
    color: white;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
`;



export default function Header() {
    const {isLoggedIn} = useAuth();
    const navigate = useNavigate();

    const onClickLogo = () => {
        isLoggedIn ? navigate('/') : navigate('/search')
    }

    const moveToLoginPage = () => {
        navigate('/login');
    };

    const moveToMyPage = () => {
        navigate('/mypage');
    };

    const handleMoveToAdd = () => {
        if (isLoggedIn) {
            navigate('/add-product');
        } else {
            alert('로그인 후 이용해주세요.');
        }
    };

    const handleMoveToSearch = () => {
        navigate('/search');
    };

    


    return (
        <HeaderContainer>
                <TitleContainer onClick={onClickLogo}>
                    <Title>CLOSET</Title>
                </TitleContainer>
                <MenuContainer>
                    {isLoggedIn ? (
                        <ProfileBtn onClick={moveToMyPage}>
                            님
                        </ProfileBtn>
                    ): (
                        <ProfileBtn onClick={moveToLoginPage}>
                            로그인/회원가입
                        </ProfileBtn>
                    )}
                    <MoveToAddBtn onClick={handleMoveToAdd}>
                        <CiCirclePlus />
                    </MoveToAddBtn>
                    <MoveToSearchBtn onClick={handleMoveToSearch}>
                        <CiSearch />
                    </MoveToSearchBtn>
                </MenuContainer>
        </HeaderContainer>
    )
}