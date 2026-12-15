'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

import { useModal } from '@/context/ModalContext'
import { useLeadForm } from '@/utils/useLeadForm'
import { FieldError } from '@/components/common'

export function Modal() {
  const { isOpen, closeModal } = useModal()

  const {
    formData,
    errors,
    sendError,
    isSubmitting,
    handleChange,
    phoneFocusHandlers,
    handleSubmit,
    reset,
  } = useLeadForm(closeModal)

  const handleClose = () => {
    reset()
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

            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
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
                <FieldError message={errors.name} className="mx-4 text-red-500" />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-xs font-semibold text-zinc-500 uppercase">
                  Номер телефону
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  {...phoneFocusHandlers}
                  onChange={handleChange}
                  placeholder="+380 XX XXX XX XX"
                  className={`rounded-full border px-4 py-3 text-zinc-800 transition-all outline-none focus:ring-2 ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-zinc-300 focus:border-[#ffca3e] focus:ring-[#ffca3e]/20'
                  }`}
                />
                <FieldError message={errors.phone} className="mx-4 text-red-500" />
              </div>

              {sendError && (
                <p className="text-center text-sm font-medium text-red-500">{sendError}</p>
              )}

              {/* GTM counts this form by Click Text containing "SUBMIT" (the old site's button text),
                  and the footer form by "Надіслати", so this one says neither visibly. Keep the text
                  directly in the button: a click on a wrapping element would report only its text. */}
              <button
                type="submit"
                disabled={isSubmitting}
                aria-label={isSubmitting ? 'Надсилання...' : 'Відправити'}
                className="mt-2 w-full cursor-pointer rounded-full bg-[#ffca3e] py-3.5 font-bold text-[#1b1b1b] shadow-md transition-all hover:bg-[#eab332] disabled:opacity-50"
              >
                {isSubmitting ? (
                  'Надсилання...'
                ) : (
                  <>
                    Відправити<span className="sr-only">SUBMIT</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
