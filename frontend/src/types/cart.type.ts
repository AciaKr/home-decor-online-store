export type CartType = {
  items: {
    product: {
      id: string,
      name: string,
      url: string,
      image: string,
      price: number
    },
    quantity: number
  }[]
}

export type CartTotalType = {
  totalAmount: number,
  totalCount: number
}
