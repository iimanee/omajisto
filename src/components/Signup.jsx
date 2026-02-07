import { Button } from "@/components/ui/button"
import { GalleryVerticalEnd } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Link } from "react-router-dom"
import React from "react"
import LogoIcon from "../assets/img/logoOmajisto.png";
import LoginPage  from "./Login.jsx"
import verticalVideo from '../assets/video/verticalVideo.mp4';

function cn(...classes) {
  return classes.filter(Boolean).join(" ")
}

export default function Signup() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT */}
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
        <Link to="/" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex h-6 w-6 items-center justify-center rounded-md">
            <img
              src={LogoIcon}
              alt="Logo"
              style={{
                width: 34,
                height: 34,
                objectFit: "contain"}}/></div>
            OMAJISTO
            </Link>
        </div>
        

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <SignupForm />
          </div>
        </div>
      </div>

      {/* RIGHT */}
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

function SignupForm ({ className, ...props }) {
  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <p className="text-muted-foreground text-sm">
          Fill in the form below to create your account
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium">Full Name</label>
          <Input placeholder="John Doe" required />
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <Input type="email" placeholder="m@example.com" required />
          <p className="text-xs text-muted-foreground mt-1">
            We’ll never share your email.
          </p>
        </div>

        <div>
          <label className="text-sm font-medium">Password</label>
          <Input type="password" required />
        </div>

        <div>
          <label className="text-sm font-medium">Confirm Password</label>
          <Input type="password" required />
        </div>

        <Button type="submit" className="w-full bg-violet-500 hover:bg-purple-900">
          Create Account
        </Button>

        <div className="relative text-center text-sm">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>

        <Button variant="outline" type="button" className="w-full gap-2 border-violet-500">
          <image
            className="size-4"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12..." />
          </image>
          Sign up with GitHub
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/Login" className="underline">
            Log in
          </Link>
        </p>
      </div>
    </form>
  )
}