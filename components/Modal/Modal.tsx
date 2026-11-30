'use client'

import { useState, SubmitEvent, ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

import { useModal } from '@/context/ModalContext'
import {
  DEFAULT_FORM_DATA,
  DEFAULT_FORM_ERRORS, delayedClearError,
  delayedClearForm,
  formatPhoneNumber,
  sendLeadToTelegram,
  validateForm,
} from '@/utils'
import { SendFormErrorsType, SendFormType } from '@/types'

export function Modal() {
  const { isOpen, closeModal } = useModal()

  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [isError, setIsError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<SendFormType>(DEFAULT_FORM_DATA)
  const [errors, setErrors] = useState<SendFormErrorsType>(DEFAULT_FORM_ERRORS)

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    setFormData((prev) => ({ ...prev, phone: formatted }))

    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: '' }))
    }
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const sendForm = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatusMessage(null)

    const validation = validateForm(formData.name, formData.phone)
    if (!validation.valid) {
      setIsError(true)
      setErrors(validation.errors)
      if (validation.errors.system) {
        setStatusMessage(validation.errors.system)
      }
      return
    }

    setErrors(DEFAULT_FORM_ERRORS)
    setIsLoading(true)

    try {
      await sendLeadToTelegram(formData)

      setIsError(false)
      setStatusMessage('Ваш запит відправлено успішно!')

      setTimeout(() => handleClose(), 1500)
    } catch (err: unknown) {
      setIsError(true)
      setStatusMessage(err instanceof Error ? err.message : 'Помилка! Спробуйте пізніше.')
    } finally {
      setIsLoading(false)
      delayedClearError(setIsError, setStatusMessage)
      delayedClearForm(setFormData)
    }
  }

  const handleClose = () => {
    setIsLoading(false)
    setIsError(false)
    setFormData(DEFAULT_FORM_DATA)
    setErrors(DEFAULT_FORM_ERRORS)
    setStatusMessage(null)
    closeModal()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 cursor-pointer text-zinc-400 transition-colors hover:text-zinc-700"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <h3 className="mb-2 text-center text-2xl font-bold text-[#1b1b1b]">
              Зворотній дзвінок
            </h3>
            <p className="mb-6 text-center text-sm text-zinc-600">
              Заповнюй форму та наш менеджер зателефонує тобі в найкоротший час
            </p>

            <form onSubmit={sendForm} className="flex flex-col space-y-4">
              <div className="flex flex-col">
                <label className="mb-1 text-xs font-semibold text-zinc-500 uppercase">
                  Ваше ім&apos;я
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Введіть Ваше ім'я"
                  className={`rounded-full border px-4 py-3 text-zinc-800 transition-all outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-zinc-300 focus:border-[#ffca3e] focus:ring-[#ffca3e]/20'
                  }`}
                />
                {errors.name && <span className="mx-4 mt-1 text-xs text-red-500">{errors.name}</span>}
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-xs font-semibold text-zinc-500 uppercase">
                  Номер телефону
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  placeholder="099 000 00 00"
                  className={`rounded-full border px-4 py-3 text-zinc-800 transition-all outline-none focus:ring-2 ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-zinc-300 focus:border-[#ffca3e] focus:ring-[#ffca3e]/20'
                  }`}
                />
                {errors.phone && <span className="mx-4 mt-1 text-xs text-red-500">{errors.phone}</span>}
              </div>

              {statusMessage && (
                <p
                  className={`text-center text-sm font-medium ${
                    isError ? 'text-red-500' : 'text-green-600'
                  }`}
                >
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 w-full cursor-pointer rounded-full bg-[#ffca3e] py-3.5 font-bold text-[#1b1b1b] shadow-md transition-all hover:bg-[#eab332] disabled:opacity-50"
              >
                {isLoading ? 'Надсилання...' : 'Надіслати'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
