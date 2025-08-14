import styled from "styled-components"

const FooterContainer = styled.div`
    position: fixed;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    font-size: 0.5rem;
    background-color: lightgray;
    padding: 0.5rem;
`;

export default function Footer() {
    return (
        <FooterContainer>
            <p>Footer</p>
            <p>© 2025 CLOSET. All rights reserved.</p>
        </FooterContainer>
    )
}