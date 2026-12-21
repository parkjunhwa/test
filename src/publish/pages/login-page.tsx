import * as React from "react"
import { CommandIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { navigate } from "@/lib/app-routes"
import { sampleAccount, signIn } from "@/lib/session"

export function LoginPage() {
  const [email, setEmail] = React.useState<string>(sampleAccount.email)
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      email.trim() !== sampleAccount.email ||
      password !== sampleAccount.password
    ) {
      setError("이메일 또는 비밀번호가 올바르지 않습니다.")
      return
    }

    signIn()
    navigate("/")
  }

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-10">
      <img
        src="/seoul-aerial-night-login.jpg"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <Card className="relative z-10 w-full max-w-sm shadow-xl">
        <CardHeader className="gap-3">
          <div className="mb-4 flex flex-col items-center gap-2 text-center">
            <CommandIcon className="size-8" />
            <span className="text-base font-semibold">샘플데쉬보드</span>
          </div>
          <div className="flex flex-col gap-1">
            <CardTitle className="text-xl">로그인</CardTitle>
            <CardDescription>
              계정으로 로그인한 뒤 대시보드를 사용합니다.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-1.5 text-sm">
              이메일
              <Input
                type="email"
                name="email"
                autoComplete="username"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError("")
                }}
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              비밀번호
              <Input
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError("")
                }}
              />
            </label>
            {error ? (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            ) : null}
            <Button type="submit" className="w-full">
              로그인
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col items-start gap-1 text-sm">
          <p className="text-xs text-muted-foreground">공개 샘플 계정</p>
          <p>
            아이디 <span className="font-medium">{sampleAccount.email}</span>
          </p>
          <p>
            비밀번호 <span className="font-medium">{sampleAccount.password}</span>
          </p>
        </CardFooter>
      </Card>
      <p className="absolute right-4 bottom-3 z-10 text-[10px] text-white/55">
        사진 Takipoint123, CC BY-SA 4.0
      </p>
    </main>
  )
}
