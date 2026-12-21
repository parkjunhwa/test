import { loginPath, navigate } from "@/lib/app-routes"

const storageKey = "sample-dashboard-session"

export const sampleAccount = {
  email: "admin@comeprima.co.kr",
  password: "sample",
  name: "박준화",
} as const

export function isSignedIn() {
  return sessionStorage.getItem(storageKey) === "1"
}

export function signIn() {
  sessionStorage.setItem(storageKey, "1")
  window.dispatchEvent(new Event("app:session"))
}

export function signOut() {
  sessionStorage.removeItem(storageKey)
  window.dispatchEvent(new Event("app:session"))
}

export function signOutAndLeave() {
  signOut()
  navigate(loginPath)
}
