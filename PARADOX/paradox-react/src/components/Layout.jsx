// src/components/Layout.jsx
import React from 'react';
import styled from 'styled-components';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const LayoutContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
`;

const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
`;

const PageScrollArea = styled.main`
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
  background-color: ${props => props.theme.colors.background};
`;

const Layout = () => {
  return (
    <LayoutContainer>
      <Sidebar />
      <MainContent>
        <Header />
        <PageScrollArea>
          <Outlet />
        </PageScrollArea>
      </MainContent>
    </LayoutContainer>
  );
};

export default Layout;
