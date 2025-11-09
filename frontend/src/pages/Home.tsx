import { Box, Button, Heading, HStack, Stack, Text, useColorModeValue } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const heroGradient = useColorModeValue('linear(to-r, brand.50, white)', 'linear(to-r, gray.800, gray.700)')
  const descColor = useColorModeValue('gray.600', 'gray.300')

  return (
    <Stack spacing={12}>
      <Box
        textAlign="center"
        py={{ base: 12, md: 20 }}
        px={{ base: 4, md: 0 }}
        bgGradient={heroGradient}
        borderRadius="2xl"
      >
        <Heading size="2xl" mb={4} lineHeight={1.1}>
          Launch your tech career from campus
        </Heading>
        <Text fontSize={{ base: 'md', md: 'lg' }} color={descColor} maxW="3xl" mx="auto">
          Discover internships and jobs, learn with curated resources, and prove your skills with quick quizzes.
        </Text>
        <HStack justify="center" mt={8} spacing={4}>
          {/* Show login/register for unauthenticated users; opportunities/resources become available after login */}
          {!user ? (
            <>
              <Button as={Link} to="/login" size="lg" colorScheme="blue">Login</Button>
              <Button as={Link} to="/register" size="lg" variant="outline">Register</Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/opportunities" size="lg" colorScheme="blue">Explore Opportunities</Button>
              <Button as={Link} to="/resources" size="lg" variant="outline">Browse Resources</Button>
            </>
          )}
        </HStack>
      </Box>

      <HStack spacing={6} justify="center" wrap="wrap">
        <Feature title="Curated roles" desc="Frontend, Backend, Fullstack & more" />
        <Feature title="Skill building" desc="Short, high‑quality course links" />
        <Feature title="Assess & track" desc="One‑click apply and quiz results" />
      </HStack>
    </Stack>
  )
}

function Feature({ title, desc }: { title: string; desc: string }) {
  const descColor = useColorModeValue('gray.600', 'gray.400')
  const borderColor = useColorModeValue('gray.200', 'gray.700')
  return (
    <Box p={5} borderWidth="1px" borderRadius="lg" minW={{ base: 'full', md: 'sm' }} textAlign="center" borderColor={borderColor}>
      <Heading size="md" mb={1}>{title}</Heading>
      <Text color={descColor}>{desc}</Text>
    </Box>
  )
}
