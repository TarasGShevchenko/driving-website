'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Phone, MapPin } from 'lucide-react'

import { goToInstagram } from '@/utils'
import { PageContainer, SectionTitle } from '@/components'

export default function ContactPage() {
  return (
    <PageContainer>
      <SectionTitle>Контакти</SectionTitle>

      <div className="mx-2 mb-10 flex w-[300px] items-center sm:w-[512px]">
        <Image
          src="/icons/logo-contact.png"
          alt="logo"
          width={512}
          height={200}
          className="w-full object-contain"
          priority
        />
      </div>

      <div className="flex w-full max-w-[1000px] flex-col items-center justify-between gap-10 md:flex-row md:items-start">
        <a
          href="tel:+380504408800"
          className="group flex flex-col items-center justify-center text-[#1b1b1b] transition-colors hover:text-[#ffca3e]"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center">
            <Phone className="text-[#ffca3e]" size={40} />
          </div>
          <span className="text-center text-xl font-medium">+38 050 440 88 00</span>
        </a>

        <button
          onClick={goToInstagram}
          className="group flex cursor-pointer flex-col items-center justify-center border-none bg-transparent text-[#1b1b1b] transition-colors hover:text-[#ffca3e]"
        >
          <div className="mb-4 flex h-14 w-14 items-center justify-center">
            <Image
              src={'/icons/instagram.svg'}
              alt="instagram"
              width={40}
              height={40}
              className="inline object-contain [filter:brightness(0)_saturate(100%)_invert(82%)_sepia(45%)_saturate(923%)_hue-rotate(341deg)_brightness(103%)_contrast(102%)]"
            />
          </div>
          <span className="text-center text-xl font-medium">Instagram</span>
        </button>

        <div className="flex flex-col items-center justify-center text-[#1b1b1b]">
          <div className="mb-4 flex h-14 w-14 items-center justify-center">
            <MapPin className="text-[#ffca3e]" size={40} />
          </div>
          <span className="text-center text-xl font-medium">
            Харківське шосе, 144-б
            <br />
            ТЦ &quot;Сільпо&quot;, 2-й поверх
          </span>
        </div>
      </div>

      <div className="my-10 h-[320px] w-full max-w-[320px] overflow-hidden rounded-xl shadow-[0px_0px_12px_10px_#c5c5c5] sm:max-w-[1000px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d437.0600307523816!2d30.64978857413313!3d50.42136823874502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4c5953c0c5ded%3A0xca85622673f64803!2z0KHRltC70YzQv9C-!5e0!3m2!1suk!2sua!4v1694972845895!5m2!1suk!2sua"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="contactMap"
        />
      </div>
    </PageContainer>
  )
}
