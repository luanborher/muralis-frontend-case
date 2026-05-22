import { FiHome, FiUsers } from "react-icons/fi";
import { HiOutlineUser } from "react-icons/hi2";
import {
  Avatar,
  AvatarWrapper,
  Container,
  Menu,
  MenuItem,
  UserArea,
  UserEmail,
  UserName
} from "./styles";

export const Sidebar = () => {
  return (
    <Container>
      <UserArea>
        <AvatarWrapper>
          <Avatar>
            <HiOutlineUser />
          </Avatar>
        </AvatarWrapper>

        <UserName>Silva Junior</UserName>
        <UserEmail>silva.junior@empresa.com</UserEmail>
      </UserArea>

      <Menu>
        <MenuItem to="/dashboard">
          <FiHome />
          Home
        </MenuItem>

        <MenuItem to="/ingressantes">
          <FiUsers />
          Ingressantes
        </MenuItem>
      </Menu>
    </Container>
  );
};