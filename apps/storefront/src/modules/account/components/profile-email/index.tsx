import { HttpTypes } from "@medusajs/types"

type MyInformationProps = {
  customer: HttpTypes.StoreCustomer
}

const ProfileEmail: React.FC<MyInformationProps> = ({ customer }) => {
  return (
    <div
      className="flex flex-col text-small-regular"
      data-testid="account-email"
    >
      <span className="uppercase text-ui-fg-base">Email</span>
      <span className="font-semibold" data-testid="current-info">
        {customer.email}
      </span>
    </div>
  )
}

export default ProfileEmail
