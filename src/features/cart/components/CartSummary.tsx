import DeliveryIcon from "@/components/icons/delivery"
import ShopIcon from "@/components/icons/ShopIcon"

import CartActionButton from "./CartActionButton"
import CartTotalLine from "./CartTotalLine"

interface CartSummaryProps {
  total: number
  itemCount: number
}

// Pied autonome : le conteneur (CartDrawer) le colle en bas (shrink-0, contenu défilant au-dessus).
// TODO(logic-builder): itemCount = somme des quantités, total = somme des totaux de ligne (getLineTotal)
export default function CartSummary({ total, itemCount }: CartSummaryProps) {
  return (
    <div className="flex w-full flex-col items-center gap-3 border-t border-border/50 bg-background px-5 pt-5 pb-4 shadow-bar">
      <CartTotalLine total={total} itemCount={itemCount} />
      <CartActionButton
        variant="primary"
        icon={<DeliveryIcon aria-hidden="true" />}
        label="Commander sur glovo"
        href="https://glovoapp.com/en/tn/tunis/stores/la-patisserie-dines-tis?content=menu-c.2938328373&section=gamme-sans-s.6255808608"
        className="md:max-w-87.5 xl:max-w-none"
      />
      {/* TODO: parcours Click & Collect non dessiné (bouton inerte) */}
      <CartActionButton
        variant="secondary"
        icon={<ShopIcon aria-hidden="true" />}
        label="Click & Collect"
        className="md:max-w-87.5 xl:max-w-none"
      />
    </div>
  )
}
