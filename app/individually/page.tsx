import type { Metadata } from 'next'

import {
  Paragraph,
  SectionTitle,
  SectionIndividually,
  PageContainer,
  ParagraphWrapper,
} from '@/components'
import { getPageMetadata } from '@/utils'

export const metadata: Metadata = getPageMetadata({
  path: '/individually',
  title: 'Індивідуальні заняття з водіння',
  description:
    'Індивідуальні уроки водіння з інструктором автошколи Driving на авто з механічною або автоматичною коробкою передач.',
})

export default function IndividuallyPage() {
  return (
    <PageContainer>
      <SectionTitle>Індивідуальне навчання</SectionTitle>

      <ParagraphWrapper>
        <Paragraph>
          Для всіх бажаючих підвищити свої навички водіння наша автошкола надає послуги
          індивідуальних занять з кваліфікованими інструкторами на сучасних автомобілях, обладнаних,
          як автоматичною так і механічною коробками передач на ваш вибір.
        </Paragraph>

        <Paragraph>
          Якщо для вас важлива якість, безпека і гарантований результат, то індивідуальні заняття з
          водіння – це Ваш вибір!
        </Paragraph>
      </ParagraphWrapper>

      <div className="w-full max-w-7xl">
        <SectionIndividually />
      </div>
    </PageContainer>
  )
}
