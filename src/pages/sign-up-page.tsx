import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Link } from "react-router";
import { useState } from "react";
import { useSignUp } from "@/hooks/mutations/use-sign-up.ts";

export default function SignUpPage() {
  // 입력받은 이메일, 패스워드를 state에 보관하도록
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 생성한 mutation 함수 호출
  const { mutate: signUp } = useSignUp();

  // 회원가입 버튼 이벤트 핸들러(화살표 함수)
  const handleSignUpClick = () => {
    // 입력값 검증 : trim() 처리 등
    if (email.trim() === "") return;
    if (password.trim() === "") return;

    signUp({ email, password });
  };

  return (
    <div className="flex flex-col gap-8">
      {/* 페이지 타이틀 */}
      <div className="text-xl font-bold">회원가입</div>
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
      {/* 회원가입 버튼 */}
      <div>
        <Button className="w-full" onClick={handleSignUpClick}>
          회원가입
        </Button>
      </div>
      {/* 로그인 페이지로 이동 */}
      <div>
        <Link className="text-muted-foreground hover:underline" to={"/sign-in"}>
          이미 계정이 있다면? 로그인
        </Link>
      </div>
    </div>
  );
}
