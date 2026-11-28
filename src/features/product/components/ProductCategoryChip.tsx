type ProductCategoryChipProps = {
  label: string
}

export default function ProductCategoryChip({ label }: ProductCategoryChipProps) {
  return (
    <span className="inline-flex w-fit items-center rounded-full bg-secondary px-5 py-1 text-xs leading-[1.3] font-medium tracking-figma-2 whitespace-nowrap text-secondary-foreground xl:text-base xl:leading-[1.6]">
      {label}
    </span>
  )
}
