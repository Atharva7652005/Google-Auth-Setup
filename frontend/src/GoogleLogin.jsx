import React from 'react'
import {useGoogleLogin} from '@react-oauth/google'
import { googleAuth } from './api'
import {useNavigate} from 'react-router-dom'

function GoogleLogin() {
    const navigate = useNavigate()
    const responseGoogle = async (authResult) => {
        try {
            if(authResult['code']) {
                const result = await googleAuth(authResult['code'])
                const { email, name, picture } = result.data.user
                const token = result.data.token
                const obj = {
                    email,
                    name,
                    picture,
                    token
                }
                localStorage.setItem('user', JSON.stringify(obj))
                
                console.log('User Info: ', { email, name, picture })
                console.log(`Token : ,${token}`)

                navigate('/dashboard')
            }
        } catch (error) {
            console.error('Error occurred while handling Google login:', error)
        }
    }
    const googlelogin = useGoogleLogin({
        onSuccess: responseGoogle,
        onError: responseGoogle,
        flow: 'auth-code'
    })
  return (
    <>
        <div className="App">
            <button
                onClick={googlelogin}
            >
                Sign in with Google
            </button>
        </div>
    </>
  )
}

export default GoogleLogin