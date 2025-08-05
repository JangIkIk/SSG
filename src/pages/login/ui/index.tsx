// package
import { useState, type ReactElement } from 'react';
// slice
import { S } from './styles';
// layer
import Button from '@/shared/ui/button';
import { usePostLogin } from '@/entity/auth/post-login';
import { TokenKeep } from "@/shared/utils/token-keep";
/**
 * @Desc 로그인 Page
*/
function Login(): ReactElement {
  const [userId, setUserId] = useState<string>('');
  const [userPassword, setUserPassword] = useState<string>('');
  const { removeToken } = TokenKeep();
  
  const submitLogin  = usePostLogin();
  
  removeToken();
  return (
    <S.LoginContainer>
      <S.LoginForm onSubmit={(event) => {
        event.preventDefault();
        submitLogin({userId, userPassword})
      }}>
        <S.Title>로그인</S.Title>
        <S.InputGroup>
          <S.Label htmlFor="userid">아이디</S.Label>
          <S.Input
            type="text"
            id="userid"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="아이디를 입력하세요"
            required
          />
        </S.InputGroup>
        <S.InputGroup>
          <S.Label htmlFor="userPassword">비밀번호</S.Label>
          <S.Input
            type="password"
            id="userPassword"
            value={userPassword}
            onChange={(e) => setUserPassword(e.target.value)}
            placeholder="비밀번호를 입력하세요"
            required
          />
        </S.InputGroup>
            <Button variant='primary' type='submit' extraPadding="12px">로그인</Button>
      </S.LoginForm>
    </S.LoginContainer>
  );
}

export default Login;