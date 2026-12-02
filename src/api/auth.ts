// 매개변수로 email 과 password 를 전달받도록 함
import supabase from "@/lib/supabase.ts";
import type {Provider} from "@supabase/supabase-js";

// 회원가입 - 비동기함수
export async function signUp({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  // const response = await supabase.auth.signUp({
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) throw Error;
  return data; // 회원가입이기에 data를 더 작업해줄 필요없이 반환만 해주면 끝.
}

// 로그인 - 비동기함수
export async function signInWithPassword({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  // const response = await supabase.auth.signInWithPassword({
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw Error;
  return data; // 응답 받은 값을 반환하도록 만들어줌
}

// OAuth(github) 로그인 비동기함수
export async function signInWithOAuth(provider: Provider) {
  // const response = await supabase.auth.signInWithOAuth({
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
  });

  if (error) throw Error;
  return data;
}
