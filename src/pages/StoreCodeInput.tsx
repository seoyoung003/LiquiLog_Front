import { AuthButton } from '@/components/AuthButton'
import { AuthInput } from '@/components/AuthInput'
import React from 'react'

export const StoreCodeInput = () => {
  return (
    <div className='flex min-h-[100dvh] items-center flex-col justify-center gap-10'>
      <p className='text-2xl color-secondary text-secondary font-bold'>매장 코드를 입력해주세요</p>
      <AuthInput />
      <p className='text-base text-secondary'>매장 코드가 없다면</p>
      <AuthButton />
      <p className='text-sm text-secondary underline decoration-secondary'>매장 코드가 기억이 안나요</p>

    </div>
  )
}
