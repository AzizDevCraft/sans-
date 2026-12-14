import CloseIcon from "@/components/icons/CloseIcon"
import { SheetClose, SheetTitle } from "@/components/ui/sheet"

export default function CartHeader() {
  return (
    <div className="flex w-full items-center justify-between md:bg-background md:p-5 md:shadow-border-line">
      <SheetTitle className="min-w-0 text-[32px] font-medium tracking-figma-m1">
        Panier
      </SheetTitle>
      <SheetClose
        aria-label="Fermer le panier"
        className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-secondary-soft text-secondary-soft-foreground xl:bg-transparent xl:text-border"
      >
        <CloseIcon aria-hidden="true" className="size-5 xl:size-6.5" />
      </SheetClose>
    </div>
  )
}
