"use client"

import styled from "@emotion/styled"

const StyledContent = styled.div`
  background: linear-gradient(135deg, rgba(31, 41, 55, 0.8) 0%, rgba(17, 24, 39, 0.9) 100%);
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid rgba(75, 85, 99, 0.3);
  backdrop-filter: blur(10px);
  
  h2 {
    color: #ffffff;
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    border-bottom: 2px solid #3b82f6;
    padding-bottom: 0.5rem;
    display: inline-block;
  }
  
  p {
    color: #d1d5db;
    line-height: 1.7;
    font-size: 1.1rem;
  }
  
  &:hover {
    transform: translateY(-2px);
    transition: transform 0.3s ease;
  }
`

interface MovieDetailsContentProps {
  summary: string
}

export function MovieDetailsContent({ summary }: MovieDetailsContentProps) {
  return (
    <StyledContent>
      <h2>Synopsis</h2>
      <p>{summary}</p>
    </StyledContent>
  )
}
