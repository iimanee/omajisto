import { Input } from "@/components/ui/input"
import { Link } from "react-router-dom";
import { GalleryVerticalEnd } from "lucide-react"
import { Button } from "@/components/ui/button" // keep if you have shadcn Button installed
import React from "react"
import verticalVideo from '../assets/video/verticalVideo.mp4';

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT SIDE */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        {/* Brand */}
        <div className="flex justify-center gap-2 md:justify-start">
          <Link to="/" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex h-6 w-6 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="h-4 w-4" />
            </div>
            OMAJISTO
          </Link>
        </div>

        {/* Login Form */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="bg-muted relative hidden lg:block">
        < video
          src={verticalVideo}
          autoPlay
          loop
          muted
          alt="Visual"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  )
}

// ===== LoginForm component (flattened) =====
function LoginForm({ className, ...props }) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      {/* Title */}
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
        <p className="text-muted-foreground text-sm">
          Enter your email below to login to your account
        </p>
      </div>

      {/* Form Fields */}
      <div className="space-y-4">
        {/* Email */}
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input type="email" placeholder="m@example.com" required />
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Password</label>
            <a href="#" className="text-sm underline-offset-4 hover:underline">
              Forgot your password?
            </a>
          </div>
          <Input type="password" required />
        </div>

        {/* Submit */}
        <Button type="submit" className="w-full bg-violet-500 hover:bg-purple-900">
          Login
        </Button>

        {/* Separator */}
        <div className="relative text-center text-sm">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>

        {/* GitHub Login */}
        <Button variant="outline" type="button" className="w-full gap-2  border-violet-500">
          <svg
            className="h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 ..." />
          </svg>
          Login with GitHub
        </Button>

        {/* Sign up link */}
        <p className="text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/Signup"  className="underline underline-offset-4">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  )
}