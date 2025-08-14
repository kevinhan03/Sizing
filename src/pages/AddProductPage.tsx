import  AddProductModal  from '../components/AddProductModal';

import styled from 'styled-components';

const PageWrapper = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    gap: 4rem;
`;

const Inst = styled.h1`
    font-size: 2rem;
    font-weight: 600;
    color: gray;
    text-align: center;
`;


const ComponentContainer = styled.main`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 35%;
    padding: 2rem;
    background-color: #f8f9fa;
    
    border-radius: 1rem;
    height: 30rem;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);

`;


export default function AddProductPage() {
    return (
        <PageWrapper>
            <Inst>CLOSET에 없는 상품을 추가해주세요!</Inst>
            <ComponentContainer>
                <AddProductModal />
            </ComponentContainer>
        </PageWrapper>
    )
}