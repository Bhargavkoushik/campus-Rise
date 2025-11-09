import { Box, Button, Card, CardBody, FormControl, FormLabel, Heading, Input, Stack, useToast, Select } from '@chakra-ui/react'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useLocation, useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation() as any
  const [role, setRole] = useState<'student' | 'admin'>('student')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await login(email, password, role)
    toast({ title: 'Logged in', status: 'success' })
    navigate(location.state?.from ?? (role === 'admin' ? '/admin' : '/profile'))
  }

  return (
    <Box maxW="md" mx="auto">
      <Card>
        <CardBody as="form" onSubmit={onSubmit}>
          <Stack spacing={4}>
            <Heading size="md">Login</Heading>
            <FormControl isRequired>
              <FormLabel>Email</FormLabel>
              <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Password</FormLabel>
              <Input type="password" value={password} onChange={e => setPassword(e.target.value)} />
            </FormControl>
            <FormControl>
              <FormLabel>Role</FormLabel>
              <Select value={role} onChange={e => setRole(e.target.value as 'student' | 'admin')}>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
              </Select>
            </FormControl>
            <Button type="submit" colorScheme="blue" isLoading={loading}>Login</Button>
            <Button as={Link} to="/register" variant="link">Create an account</Button>
          </Stack>
        </CardBody>
      </Card>
    </Box>
  )
}
