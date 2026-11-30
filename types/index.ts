export type PriceType = {
  id: number
  name: string
  price: string
  sale: boolean
  saleText: string | null
  description: DescriptionType[]
}

export type DescriptionType = {
  id: number
  text: string
  subtext: string | null
  freeOfCharge: boolean
}

export type IndividuallyType = {
  type: string
  price: string
  time: string
}

export type AdvantagesType = {
  icon: string
  position: string
  name: string
  content: string
}

export type SendFormType = {
  name: string
  phone: string
}

export type SendFormErrorsType = {
  name: string
  phone: string
  system: string
}
