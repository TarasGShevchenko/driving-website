'use client'

import {
  SectionAdvantages,
  Paragraph,
  SectionTitle,
  PageContainer,
  ParagraphWrapper,
} from '@/components'

export default function AboutPage() {
  return (
    <PageContainer>
      <SectionTitle>Про компанію</SectionTitle>

      <div className="w-full max-w-7xl">
        <SectionAdvantages />
      </div>

      <ParagraphWrapper>
        <Paragraph>
          Ласкаво просимо до автошколи &apos;DRIVING&apos;! Ми пропонуємо високоякісні послуги
          навчання, що допоможуть вам стати впевненим водієм на дорозі. Надаємо послуги навчання
          водіння для учнів будь-якого рівня складності, від початківців до впевнених водіїв.
        </Paragraph>

        <Paragraph>
          Наші досвідчені і кваліфіковані викладачі зроблять навчання безпечним, ефективним та
          цікавим для вас. Ми також пропонуємо індивідуальний підхід до кожного учня, щоб
          забезпечити максимальний комфорт та успіх.
        </Paragraph>

        <Paragraph>
          Нашим головним прагненням є забезпечити нашим учням високу якість навчання та підтримку,
          щоб вони здобули навички правильного керування та впевненість на дорозі. Зв&apos;яжіться з
          нами, щоб дізнатися більше про наші послуги та розклади занять. Реєструйтесь сьогодні та
          почніть свій шлях до безпечного та впевненого водіння!
        </Paragraph>
      </ParagraphWrapper>
    </PageContainer>
  )
}
