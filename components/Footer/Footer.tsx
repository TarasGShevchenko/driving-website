'use client'

import { SubmitEvent, useState, ChangeEvent } from 'react'
import Image from 'next/image'

import {
  DEFAULT_FORM_DATA,
  DEFAULT_FORM_ERRORS,
  delayedClearError,
  delayedClearForm,
  formatPhoneNumber,
  sendLeadToTelegram,
  validateForm,
} from '@/utils'
import { SendFormErrorsType, SendFormType } from '@/types'

export function Footer() {
  const year = new Date().getFullYear()

  const [formData, setFormData] = useState<SendFormType>(DEFAULT_FORM_DATA)
  const [errors, setErrors] = useState<SendFormErrorsType>(DEFAULT_FORM_ERRORS)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [isError, setIsError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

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
      setFormData(DEFAULT_FORM_DATA)
    } catch (err: unknown) {
      setIsError(true)
      setStatusMessage(err instanceof Error ? err.message : 'Помилка! Спробуйте пізніше.')
    } finally {
      setIsLoading(false)
      delayedClearError(setIsError, setStatusMessage)
      delayedClearForm(setFormData)
    }
  }

  return (
    <footer className="mt-auto w-full">
      <div className="relative flex min-h-[400px] flex-col items-center justify-center gap-8 overflow-hidden px-4 py-16 md:flex-row md:justify-around">
        <Image src="/img/footer.webp" alt="" fill className="object-cover" priority={false} />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-xl px-4 text-center md:text-left">
          <h2 className="text-3xl leading-tight font-semibold text-white sm:text-4xl lg:text-5xl">
            Заповнюй форму і ми зв&apos;яжемось з тобою в найкоротші терміни!
          </h2>
        </div>

        <form
          onSubmit={sendForm}
          className="relative z-10 flex flex-col items-center p-5 md:items-start"
        >
          <div className="mx-auto my-[10px] w-[300px] rounded-full border-[3px] bg-transparent text-[#ffca3e] sm:w-[400px] md:mx-[10px]">
            <input
              type="text"
              name="name"
              placeholder="Введіть Ваше ім'я"
              value={formData.name}
              onChange={handleChange}
              className={`w-full bg-transparent px-5 py-2.5 text-center text-sm text-white placeholder-zinc-300 outline-none md:text-left`}
            />
          </div>
          {errors.name && (
            <span className="mx-4 mb-2 text-center text-xs font-medium text-red-400 md:text-left">
              {errors.name}
            </span>
          )}

          <div className="mx-auto my-[10px] w-[300px] rounded-full border-[3px] bg-transparent text-[#ffca3e] sm:w-[400px] md:mx-[10px]">
            <input
              type="tel"
              name="phone"
              placeholder="Введіть Ваш телефон (099 000 00 00)"
              value={formData.phone}
              onChange={handlePhoneChange}
              className={`w-full bg-transparent px-5 py-2.5 text-center text-sm text-white placeholder-zinc-300 outline-none md:text-left`}
            />
          </div>
          {errors.phone && (
            <span className="mx-4 mb-2 text-center text-xs font-medium text-red-400 md:text-left">
              {errors.phone}
            </span>
          )}

          {statusMessage && (
            <p
              className={`my-2 text-center text-sm font-medium md:text-left ${
                isError ? 'text-red-400' : 'text-green-400'
              }`}
            >
              {statusMessage}
            </p>
          )}

          <div className="mx-auto my-[10px] md:mx-[10px]">
            <button
              type="submit"
              disabled={isLoading}
              className="h-[45px] w-[200px] cursor-pointer rounded-full border-[3px] border-[#ffca3e] bg-transparent px-5 py-1 text-sm font-bold text-[#ffca3e] uppercase transition-all hover:bg-[#ffca3e] hover:text-[#1b1b1b] disabled:opacity-50"
            >
              <span className="block">{isLoading ? 'Надсилання...' : 'Надіслати'}</span>
            </button>
          </div>
        </form>
      </div>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d437.0600307523816!2d30.64978857413313!3d50.42136823874502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4c5953c0c5ded%3A0xca85622673f64803!2z0KHRltC70YzQv9C-!5e0!3m2!1suk!2sua!4v1694972845895!5m2!1suk!2sua"
        width="100%"
        height="450"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Карта"
        className="block dark:opacity-90 dark:[filter:invert(0.92)_hue-rotate(180deg)]"
      />

      <div className="bg-black py-3 text-center text-sm text-white">© Driving {year}</div>
    </footer>
  )
}
