import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Link } from "react-router";
import { useState } from "react";
import { useSignInWithPassword } from "@/hooks/mutations/use-sign-in-with-password.ts";
import gitHubLogo from "@/assets/github-mark.svg";
import { useSignInWithOauth } from "@/hooks/mutations/use-sign-in-with-oauth.ts";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // mutation 호출
  const { mutate: signInWithPassword } = useSignInWithPassword();
  const { mutate: signInWithOAuth } = useSignInWithOauth();

  // 로그인 버튼 이벤트 핸들러
  const handleSignInWithPasswordClick = () => {
    if (email.trim() === "") return;
    if (password.trim() === "") return;

    signInWithPassword({
      email,
      password,
    });
  };

  // github 로그인 버튼 이벤트 핸들러
  const handleSignInWithOAuthClick = () => {
    signInWithOAuth("github");
  };

  return (
    <div className="flex flex-col gap-8">
      {/* 페이지 타이틀 */}
      <div className="text-xl font-bold">로그인</div>
      {/* 페이지 콘텐츠 */}
      <div className="flex flex-col gap-2">
        {/* 이메일 */}
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="py-6"
          type="email"
          placeholder="example@abc.com"
        />
        {/* 패스워드 */}
        <Input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="py-6"
          type="password"
          placeholder="password"
        />
      </div>
      {/* 로그인 버튼 */}
      <div className="flex flex-col gap-2">
        <Button className="w-full" onClick={handleSignInWithPasswordClick}>
          로그인
        </Button>
        <Button
          className="w-full"
          variant={"outline"}
          onClick={handleSignInWithOAuthClick}
        >
          <img src={gitHubLogo} alt="github 로그인" className="h-4 w-4" />
          Github 계정으로 로그인
        </Button>
      </div>
      {/* 회원가입 페이지로 이동 */}
      <div>
        <Link className="text-muted-foreground hover:underline" to={"/sign-up"}>
          계정이 없으시다면? 회원가입
        </Link>
      </div>
    </div>
  );
}
