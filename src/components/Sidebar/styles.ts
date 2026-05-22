import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { colors, radii } from "../../styles/theme";

export const Container = styled.aside`
  position: fixed;
  width: 250px;
  min-height: 100vh;
  padding: 2rem 1.25rem;
  color: white;
  background: ${colors.primary};
  display: flex;
  flex-direction: column;

  @media (min-width: 1400px) {
    width: 280px;
  }

  @media (max-width: 1200px) {
    width: 220px;
  }

  @media (max-width: 1024px) {
    position: static;
    width: 100%;
    min-height: auto;
    padding: 16px 18px;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }

  @media (max-width: 640px) {
    padding: 14px 14px;
  }
`;

export const UserArea = styled.div`
  margin-bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;

  @media (max-width: 1024px) {
    margin-bottom: 0;
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
`;

export const AvatarWrapper = styled.div`
  margin-bottom: 1rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 1024px) {
    width: auto;
    margin-bottom: 0;
  }
`;

export const Avatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: ${colors.light};
  color: ${colors.primaryDark};
  margin-bottom: 16px;
  display: grid;
  place-items: center;
  font-size: 34px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);

  @media (max-width: 1024px) {
    width: 48px;
    height: 48px;
    font-size: 22px;
    margin-bottom: 0;
  }
`;

export const UserName = styled.h3`
  font-size: 16px;

  @media (max-width: 1024px) {
    font-size: 14px;
  }
`;

export const UserEmail = styled.p`
  font-size: 16px;

  @media (max-width: 1024px) {
    font-size: 12px;
  }
`;

export const Menu = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-width: 1024px) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }

  @media (max-width: 640px) {
    width: 100%;
    justify-content: center;
  }
`;

export const MenuItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: ${radii.md};
  font-size: 14px;
  transition: all 0.2s ease;

  @media (max-width: 1024px) {
    padding: 8px 10px;
    font-size: 13px;
  }

  @media (max-width: 640px) {
    flex: 1;
    justify-content: center;
  }

  &.active {
    background: #ffffff2a;
    box-shadow: inset 0 0 0 1px #fff;
  }

  &:hover {
    background: #ffffff2a;
  }
`;
