import styled from 'styled-components';

const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${({theme}) => theme.colors.light_1};
`;

const LoginForm = styled.form`
  background-color: ${({theme}) => theme.colors.light_3};
  padding: ${({theme}) => theme.spacing.xl};
  border-radius: ${({theme}) => theme.radius.lg};
  box-shadow: ${({theme}) => theme.shadow.sm};
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: ${({theme}) => theme.spacing.md};
`;

const Title = styled.h2`
  text-align: center;
  color: ${({theme}) => theme.colors.black};
  margin-bottom: ${({theme}) => theme.spacing.md};
  font-size: ${({theme}) => theme.fontSizes.xl};
  font-weight: bold;
`;

const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: ${({theme}) => theme.spacing.sm};
`;

const Label = styled.label`
  margin-bottom: ${({theme}) => theme.spacing.sm};
  color: ${({theme}) => theme.colors.black};
  font-weight: 600;
  font-size: ${({theme}) => theme.fontSizes.medium};
`;

const Input = styled.input`
  padding: ${({theme}) => theme.spacing.sm} ${(props) => props.theme.spacing.md};
  border: 1px solid ${({theme}) => theme.colors.gray};
  border-radius: ${({theme}) => theme.radius.sm};
  font-size: ${(props) => props.theme.fontSizes.medium};
  &:focus {
    border-color: ${(props) => props.theme.colors.primary};
    outline: none;
    box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primary}40;
  }
`;

export const S = {
    LoginContainer,
    LoginForm,
    Title,
    InputGroup,
    Label,
    Input,
}