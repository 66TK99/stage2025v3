export interface Address {
  id: number
  label?: string
  firstName: string
  lastName: string
  address: string
  city: string
  postalCode: string
  country: string
  phone?: string
  isDefault?: boolean
}

export type AddressDto = Omit<Address, "id"> & { id?: number }


