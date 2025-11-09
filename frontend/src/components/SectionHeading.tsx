import { Heading, HStack, Text } from '@chakra-ui/react'

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <HStack justify="space-between" align={{ base: 'start', md: 'end' }} mb={2}>
      <Heading size="lg">{title}</Heading>
      {subtitle && <Text color="gray.500">{subtitle}</Text>}
    </HStack>
  )
}
