'use client'

import { ChangeEvent, FocusEvent, SubmitEvent, useState } from 'react'
import { useRouter } from 'next/navigation'

import { THANK_YOU_PATH } from '@/constants'
import {
  DEFAULT_FORM_DATA,
  isPhoneEmpty,
  PHONE_PREFIX,
  DEFAULT_FORM_ERRORS,
  formatPhoneNumber,
  sendLeadToTelegram,
  validateForm,
} from '@/utils'

// Shared state and submit flow of the modal and footer forms:
// validate, send to Telegram, then go to the thank-you page.
export function useLeadForm(onSuccess?: () => void) {
  const router = useRouter()

  const [formData, setFormData] = useState(DEFAULT_FORM_DATA)
  const [errors, setErrors] = useState(DEFAULT_FORM_ERRORS)
  const [sendError, setSendError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const key = name as keyof typeof formData

    setFormData((prev) => ({
      ...prev,
      [key]: key === 'phone' ? formatPhoneNumber(value) : value,
    }))

    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
  }

  // Show the +380 prefix as soon as the phone field is focused, and drop it if left empty
  const phoneFocusHandlers = {
    onFocus: (e: FocusEvent<HTMLInputElement>) => {
      const input = e.currentTarget
      setFormData((prev) => (prev.phone ? prev : { ...prev, phone: PHONE_PREFIX }))
      // iOS leaves the caret where the empty field was tapped, which in a centered input is
      // before the prefix: move it to the end once the prefix is rendered
      requestAnimationFrame(() => {
        const end = input.value.length
        input.setSelectionRange(end, end)
      })
    },
    onBlur: () => setFormData((prev) => (isPhoneEmpty(prev.phone) ? { ...prev, phone: '' } : prev)),
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSendError('')

    const validation = validateForm(formData.name, formData.phone)
    setErrors(validation.errors)
    if (!validation.valid) return

    setIsSubmitting(true)

    try {
      await sendLeadToTelegram(formData)
      onSuccess?.()
      reset()
      router.push(THANK_YOU_PATH)
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Помилка! Спробуйте пізніше.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const reset = () => {
    setFormData(DEFAULT_FORM_DATA)
    setErrors(DEFAULT_FORM_ERRORS)
    setSendError('')
  }

  return {
    formData,
    errors,
    sendError,
    isSubmitting,
    handleChange,
    phoneFocusHandlers,
    handleSubmit,
    reset,
  }
}
