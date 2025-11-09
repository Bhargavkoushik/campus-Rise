import { HStack, IconButton, Text } from '@chakra-ui/react'
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons'

export default function Pagination({
  page,
  total,
  pageSize,
  onPage
}: { page: number; total: number; pageSize: number; onPage: (p: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  return (
    <HStack justify="center" py={4}>
      <IconButton aria-label="Prev" icon={<ChevronLeftIcon />} onClick={() => onPage(Math.max(1, page - 1))} isDisabled={page <= 1} />
      <Text>Page {page} / {pages}</Text>
      <IconButton aria-label="Next" icon={<ChevronRightIcon />} onClick={() => onPage(Math.min(pages, page + 1))} isDisabled={page >= pages} />
    </HStack>
  )
}
