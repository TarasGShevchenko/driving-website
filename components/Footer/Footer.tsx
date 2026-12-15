'use client'

import Image from 'next/image'

import { useLeadForm } from '@/utils/useLeadForm'
import { FieldError, Reveal } from '@/components/common'

export function Footer() {
  const year = new Date().getFullYear()

  const {
    formData,
    errors,
    sendError,
    isSubmitting,
    handleChange,
    phoneFocusHandlers,
    handleSubmit,
  } = useLeadForm()

  return (
    <footer className="mt-auto w-full">
      <div className="relative flex min-h-[400px] flex-col items-center justify-center gap-8 overflow-hidden px-4 py-16 md:flex-row md:justify-around">
        <Image src="/img/footer.webp" alt="" fill className="object-cover" priority={false} />
        <div className="absolute inset-0 bg-black/50" />

        <Reveal className="relative z-10 max-w-xl px-4 text-center md:text-left">
          <h2 className="text-3xl leading-tight font-semibold text-white sm:text-4xl lg:text-5xl">
            Заповнюй форму і ми зв&apos;яжемось з тобою в найкоротші терміни!
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="relative z-10">
          <form onSubmit={handleSubmit} className="flex flex-col items-center p-5 md:items-start">
            <div
              className={`mx-auto my-[10px] w-[300px] rounded-full border-[3px] bg-transparent transition-colors sm:w-[400px] md:mx-[10px] ${
                errors.name ? 'border-red-400' : 'border-[#ffca3e]'
              }`}
            >
              <input
                type="text"
                name="name"
                placeholder="Введіть Ваше ім'я"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-transparent px-5 py-2.5 text-center text-base text-white placeholder-zinc-300 outline-none md:text-left`}
              />
            </div>
            <FieldError
              message={errors.name}
              className="mx-4 text-center text-red-400 md:text-left"
            />

            <div
              className={`mx-auto my-[10px] w-[300px] rounded-full border-[3px] bg-transparent transition-colors sm:w-[400px] md:mx-[10px] ${
                errors.phone ? 'border-red-400' : 'border-[#ffca3e]'
              }`}
            >
              <input
                type="tel"
                name="phone"
                placeholder="+380 XX XXX XX XX"
                value={formData.phone}
                {...phoneFocusHandlers}
                onChange={handleChange}
                className={`w-full bg-transparent px-5 py-2.5 text-center text-base text-white placeholder-zinc-300 outline-none md:text-left`}
              />
            </div>
            <FieldError
              message={errors.phone}
              className="mx-4 text-center text-red-400 md:text-left"
            />

            {sendError && (
              <p className="my-2 text-center text-sm font-medium text-red-400 md:text-left">
                {sendError}
              </p>
            )}

            <div className="mx-auto my-[10px] md:mx-[10px]">
              {/* GTM counts this form by Click Text containing "Надіслати": keep the text */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-[45px] w-[200px] cursor-pointer rounded-full border-[3px] border-[#ffca3e] bg-transparent px-5 py-1 text-sm font-bold text-[#ffca3e] uppercase transition-all hover:bg-[#ffca3e] hover:text-[#1b1b1b] disabled:opacity-50"
              >
                <span className="block">{isSubmitting ? 'Надсилання...' : 'Надіслати'}</span>
              </button>
            </div>
          </form>
        </Reveal>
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
