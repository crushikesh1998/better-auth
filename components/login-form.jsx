"use client"

import { Button } from '@/components/ui/button'
import { Card,CardContent,CardHeader,CardDescription,CardTitle } from '@/components/ui/card'
import { authClient } from '@/lib/auth-client'
import { Github,Chrome } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
const LoginForm= () => {
    const handleGoogleSignIn =async()=>{
                const data = await authClient.signIn.social({
            provider :"google",
            callbackURL :"/dashboard"
        })  
    }    
    const handleGithubSignIn =async()=>{
        const data = await authClient.signIn.social({
            provider :"github",
            callbackURL :"/dashboard"
        })  
    }    

  return (
    <div className='min-h-screen flex items-center justify-center bg-background p-4'>
        <Card className="w-full  max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">
                        Welcome Back
                    </CardTitle>
                    <CardDescription>
                        Sign in to your account using your preffered provider
                    </CardDescription>
                    <CardContent className ="space-y-4">
                        <Button variant='outline' className="w-full h-12  text-base bg-transparent" onClick={handleGoogleSignIn}>
                            Continue With Google
                        </Button>
                        <Button variant='outline' className="w-full h-12  text-base bg-transparent" onClick={handleGithubSignIn}>
                            Continue With Github
                        </Button>
                    </CardContent>
                </CardHeader>

        </Card>
      
    </div>
  )
}

export default LoginForm
