import { Box, Container, HStack, Link, Text, useColorModeValue } from '@chakra-ui/react'

export default function Footer() {
  const border = useColorModeValue('gray.200', 'gray.700')
  return (
    <Box borderTop="1px solid" borderColor={border} mt={16} py={6}>
      <Container maxW="7xl">
        <HStack justify="space-between" align="center">
          <Text fontSize="sm">© {new Date().getFullYear()} College Careers</Text>
          <HStack spacing={4} fontSize="sm">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Contact</Link>
          </HStack>
        </HStack>
      </Container>
    </Box>
  )
}
