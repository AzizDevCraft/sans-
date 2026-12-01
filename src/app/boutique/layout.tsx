export default function BoutiqueLayout({ children, modal }: LayoutProps<"/boutique">) {
  return (
    <>
      {children}
      {modal}
    </>
  )
}
