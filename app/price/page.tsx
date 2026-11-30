'use client'

import {
  SectionPrice,
  Paragraph,
  SectionTitle,
  PageContainer,
  ParagraphWrapper,
} from '@/components'

export default function PricePage() {
  return (
    <PageContainer>
      <SectionTitle>Наші тарифи</SectionTitle>

      <div className="w-full max-w-7xl">
        <SectionPrice />
      </div>

      <ParagraphWrapper>
        <Paragraph>
          Тарифи нашої автошколи – це реальна вартість якісного навчання керуванню автомобілем. На
          заняттях з водіння наші інструктори не п’ють кави а дійсно займаються з нашими учнями.
          Кожна хвилина уроку буде використана максимально ефективно і дасть гарантований результат
          коли ви сядете за кермо свого автомобіля.
        </Paragraph>

        <Paragraph>
          Вибираєте тільки те,що буде реально ефективно для Вас! Наша автошкола підготує Вас до
          керування автомобілем!
        </Paragraph>
      </ParagraphWrapper>
    </PageContainer>
  )
}
