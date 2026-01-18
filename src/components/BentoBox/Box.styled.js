import './styles.css';
import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: row;
 
  gap: 10px;
  margin-top: 50px;
  width: 100%;
  max-width: 90vw;

  justify-content: center;
  align-items: center;
  overflow: hidden;
  text-overflow: ellipsis; 
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const Box = styled.div`
min-width: 0; 
  overflow: hidden;
  border: 1px solid grey;
  color: white;
  display: flex;
  max-width: 100%;
  width: ${({ $width }) => ($width ? `${$width}px` : "auto")};
  height: ${({ $height }) => ($height ? `${$height}px` : "auto")};
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;

  &.isExpanded {
    
  
    background-color: #fff;
    z-index: 999;
  }

  &.isShrinked {
   
    
    background-color: #fff;
  }

  &.normal {
  
    
    background-color: #fff;
  }

  @media (max-width: 768px) {
    width: ${({ $mobileWidth }) =>
    $mobileWidth ? `${$mobileWidth}px` : "100%"};
  height: ${({ $mobileHeight }) =>
    $mobileHeight ? `${$mobileHeight}px` : "auto"};
    }
  }
`;
