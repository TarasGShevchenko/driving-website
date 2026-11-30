import { SendFormErrorsType, SendFormType } from '@/types'
import { isValidPhoneNumber } from 'libphonenumber-js'
import { Dispatch, SetStateAction } from 'react'

export const DEFAULT_FORM_DATA: SendFormType = { name: '', phone: '' }
export const DEFAULT_FORM_ERRORS: SendFormErrorsType = { name: '', phone: '', system: '' }

export const delayedClearForm = (clearForm: Dispatch<SetStateAction<SendFormType>>) =>
  setTimeout(() => clearForm(DEFAULT_FORM_DATA), 15000)

export const delayedClearError = (
  resetError: Dispatch<SetStateAction<boolean>>,
  clearMessage: Dispatch<SetStateAction<string | null>>
) =>
  setTimeout(() => {
    resetError(false)
    clearMessage(null)
  }, 5000)

export async function sendLeadToTelegram({ name, phone }: SendFormType) {
  const response = await fetch('/api/telegram', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, phone }),
  })

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Помилка надсилання')
  }

  return data
}

export const validateForm = (
  name: string,
  phone: string
): { valid: boolean; errors: SendFormErrorsType } => {
  const errors: SendFormErrorsType = { ...DEFAULT_FORM_ERRORS }

  if (!name.trim()) {
    errors.name = "Введіть ваше ім'я"
  }

  if (!phone.trim()) {
    errors.phone = 'Введіть номер телефону'
  } else {
    try {
      const isValidUA = isValidPhoneNumber(phone, 'UA')
      if (!isValidUA) {
        errors.phone = 'Введіть коректний український номер'
      }
    } catch {
      errors.phone = 'Невірний формат номера'
    }
  }

  const valid = !errors.name && !errors.phone && !errors.system

  return { valid, errors }
}

export const formatPhoneNumber = (value: string) => {
  let phone = value.replace(/\D/g, '')

  if (phone.startsWith('0')) {
    phone = '380' + phone.slice(1)
  } else if (phone.length > 0 && !phone.startsWith('38')) {
    phone = '38' + phone
  }

  if (phone.length <= 3) return '+' + phone
  if (phone.length <= 5) return `+${phone.slice(0, 3)} ${phone.slice(3)}`
  if (phone.length <= 8) return `+${phone.slice(0, 3)} ${phone.slice(3, 5)} ${phone.slice(5)}`
  if (phone.length <= 10)
    return `+${phone.slice(0, 3)} ${phone.slice(3, 5)} ${phone.slice(5, 8)} ${phone.slice(8)}`

  return `+${phone.slice(0, 3)} ${phone.slice(3, 5)} ${phone.slice(5, 8)} ${phone.slice(8, 10)} ${phone.slice(10, 12)}`
}

export const goToInstagram = () => {
  const instagramWebUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL

  if (!instagramWebUrl) return

  const isMobileDevice = window.innerWidth <= 768

  if (isMobileDevice) {
    window.location.href = instagramWebUrl
  } else {
    window.open(instagramWebUrl, '_blank', 'noopener,noreferrer')
  }
}
