import { Box, Button, Container, Flex, HStack, IconButton, Spacer, Text, useColorMode, useColorModeValue } from '@chakra-ui/react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { SunIcon, MoonIcon } from '@chakra-ui/icons'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { colorMode, toggleColorMode } = useColorMode()
  const bg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')

  const homeTo = user ? (user.role === 'admin' ? '/admin' : '/profile') : '/'

  return (
    <Box position="sticky" top={0} zIndex={10} bg={bg} borderBottom="1px solid" borderColor={border}>
      <Container maxW="7xl" py={3}>
        <Flex align="center" gap={4}>
          <Text as={Link} to={homeTo} fontWeight="bold" fontSize="lg">Campus Rise</Text>
          <HStack spacing={4}>
            {/* Only show Opportunities and Resources to authenticated users */}
            {user ? (
              <>
                <Button as={Link} to="/opportunities" variant="ghost" size="sm">Opportunities</Button>
                <Button as={Link} to="/resources" variant="ghost" size="sm">Resources</Button>
                {user.role === 'student' && <Button as={Link} to="/applications" variant="ghost" size="sm">My Applications</Button>}
                {user?.role === 'admin' && <Button as={Link} to="/admin" variant="ghost" size="sm">Admin</Button>}
              </>
            ) : null}
          </HStack>
          <Spacer />
          <IconButton
            aria-label="Toggle color mode"
            icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
            onClick={toggleColorMode}
            variant="ghost"
            size="sm"
          />
          {user ? (
            <HStack spacing={2}>
              <Button as={Link} to="/profile" size="sm" variant="outline">{user.name}</Button>
              <Button size="sm" colorScheme="red" onClick={() => { logout(); navigate('/'); }}>Logout</Button>
            </HStack>
          ) : (
            <HStack>
              <Button as={Link} to="/login" size="sm" variant="outline">Login</Button>
              <Button as={Link} to="/register" size="sm" colorScheme="blue">Register</Button>
            </HStack>
          )}
        </Flex>
      </Container>
    </Box>
  )
}
