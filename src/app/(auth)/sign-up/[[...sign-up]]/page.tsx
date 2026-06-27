import React from 'react'
import { SignUp} from "@clerk/nextjs";

// In React, we use camel-case notation where 1st letter is in caps
function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50"><SignUp/></div>
  )
}

export default SignUpPage