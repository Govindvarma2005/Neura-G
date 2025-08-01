"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { LoginForm } from "./login-form"
import { SignupForm } from "./signup-form"

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  createdAt: string
}

interface AuthWrapperProps {
  children: (user: User) => React.ReactNode
}

export function AuthWrapper({ children }: AuthWrapperProps) {
  const [user, setUser] = useState<User | null>(null)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isInitializing, setIsInitializing] = useState(true)
  const [showWelcome, setShowWelcome] = useState(false)

  // Check for existing session on mount
  useEffect(() => {
    const checkExistingSession = () => {
      const savedUser = localStorage.getItem("resumeBuilder_user")
      const sessionExpiry = localStorage.getItem("resumeBuilder_sessionExpiry")

      if (savedUser && sessionExpiry) {
        const expiryDate = new Date(sessionExpiry)
        if (expiryDate > new Date()) {
          setUser(JSON.parse(savedUser))
        } else {
          // Session expired, clear storage
          localStorage.removeItem("resumeBuilder_user")
          localStorage.removeItem("resumeBuilder_sessionExpiry")
        }
      }
      setIsInitializing(false)
    }

    checkExistingSession()
  }, [])

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)

    try {
      setShowWelcome(false)
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Check if user exists in localStorage
      const existingUsers = JSON.parse(localStorage.getItem("resumeBuilder_users") || "{}")
      const user = existingUsers[email]

      if (user && user.password === password) {
        // User exists and password matches
        const loginUser: User = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          createdAt: user.createdAt,
        }

        // Save to localStorage with 7-day expiry
        const expiryDate = new Date()
        expiryDate.setDate(expiryDate.getDate() + 7)

        localStorage.setItem("resumeBuilder_user", JSON.stringify(loginUser))
        localStorage.setItem("resumeBuilder_sessionExpiry", expiryDate.toISOString())

        setUser(loginUser)
      } else if (user && user.password !== password) {
        // User exists but wrong password
        throw new Error("Invalid password. Please check your password and try again.")
      } else {
        // User doesn't exist
        throw new Error("No account found with this email. Please sign up first or check your email address.")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignup = async (userData: {
    firstName: string
    lastName: string
    email: string
    password: string
  }) => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem("resumeBuilder_users") || "{}")

      if (existingUsers[userData.email]) {
        throw new Error("An account with this email already exists. Please sign in instead.")
      }

      const newUser = {
        id: Date.now().toString(),
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        createdAt: new Date().toISOString(),
        password: userData.password,
      }

      // Store user in users database
      existingUsers[userData.email] = newUser
      localStorage.setItem("resumeBuilder_users", JSON.stringify(existingUsers))

      // Show success message
      const successDiv = document.createElement("div")
      successDiv.innerHTML = `
      <div style="position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 16px 24px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 9999; font-family: system-ui;">
        🎉 Account created successfully!<br>
        <small>Please sign in with your credentials</small>
      </div>
    `
      document.body.appendChild(successDiv)
      setTimeout(() => {
        if (document.body.contains(successDiv)) {
          document.body.removeChild(successDiv)
        }
      }, 4000)

      // Switch to login mode after a short delay
      setTimeout(() => {
        setAuthMode("login")
        setShowWelcome(true)
        setError(null)
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPassword = (email: string) => {
    // Simulate sending reset email
    console.log(`Password reset sent to: ${email}`)
  }

  const handleSocialLogin = async (provider: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate social login API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock social login data - in real app this would come from OAuth provider
      const socialUserData = {
        google: {
          firstName: "John",
          lastName: "Doe",
          email: "john.doe@gmail.com",
          id: "google_" + Date.now(),
        },
        github: {
          firstName: "Jane",
          lastName: "Smith",
          email: "jane.smith@github.com",
          id: "github_" + Date.now(),
        },
      }

      const userData = socialUserData[provider as keyof typeof socialUserData]

      if (!userData) {
        throw new Error("Social login provider not supported")
      }

      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem("resumeBuilder_users") || "{}")
      let user = existingUsers[userData.email]

      if (!user) {
        // Create new user from social login
        const newUser = {
          id: userData.id,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          createdAt: new Date().toISOString(),
          socialProvider: provider,
          password: null, // Social users don't have passwords
        }

        existingUsers[userData.email] = newUser
        localStorage.setItem("resumeBuilder_users", JSON.stringify(existingUsers))
        user = newUser
      }

      // Create session
      const loginUser: User = {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        createdAt: user.createdAt,
      }

      // Save to localStorage with 7-day expiry
      const expiryDate = new Date()
      expiryDate.setDate(expiryDate.getDate() + 7)

      localStorage.setItem("resumeBuilder_user", JSON.stringify(loginUser))
      localStorage.setItem("resumeBuilder_sessionExpiry", expiryDate.toISOString())

      setUser(loginUser)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Social login failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("resumeBuilder_user")
    localStorage.removeItem("resumeBuilder_sessionExpiry")
    // Don't remove users database or user-specific data on logout
    setUser(null)
  }

  // Show loading spinner during initialization
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-4 animate-pulse">
            <div className="w-6 h-6 bg-white rounded-full"></div>
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // If user is authenticated, render the main app
  if (user) {
    return (
      <>
        {children(user)}
        {/* Add logout functionality to the main app */}
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg transition-colors duration-200 text-sm"
          >
            Logout
          </button>
        </div>
      </>
    )
  }

  // Show authentication forms
  if (authMode === "login") {
    return (
      <LoginForm
        onLogin={handleLogin}
        onSwitchToSignup={() => {
          setAuthMode("signup")
          setShowWelcome(false)
          setError(null)
        }}
        onForgotPassword={handleForgotPassword}
        onSocialLogin={handleSocialLogin}
        isLoading={isLoading}
        error={error}
        showWelcome={showWelcome}
      />
    )
  }

  return (
    <SignupForm
      onSignup={handleSignup}
      onSwitchToLogin={() => {
        setAuthMode("login")
        setError(null)
      }}
      onSocialLogin={handleSocialLogin}
      isLoading={isLoading}
      error={error}
      onSuccess={() => {
        // Additional success handling if needed
        console.log("Signup successful, switching to login")
      }}
    />
  )
}
