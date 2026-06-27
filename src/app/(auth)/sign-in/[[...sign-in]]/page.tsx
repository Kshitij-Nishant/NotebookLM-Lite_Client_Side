import React from 'react'
import { SignIn} from "@clerk/nextjs";

// In React, we use camel-case notation where 1st letter is in caps
function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50"><SignIn/></div>
  )
}

export default SignInPage