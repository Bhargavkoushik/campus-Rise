import { Box, Button, Card, CardBody, FormControl, FormLabel, Heading, Input, Stack, useToast, Select } from '@chakra-ui/react'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [role, setRole] = useState<'student' | 'admin'>('student')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await register(name, email, password, role)
    toast({ title: 'Registered', status: 'success' })
    navigate(role === 'admin' ? '/admin' : '/profile')
  }

  return (
    <Box maxW="md" mx="auto">
      <Card>
        <CardBody as="form" onSubmit={onSubmit}>
          <Stack spacing={4}>
            <Heading size="md">Register</Heading>
            <FormControl isRequired>
              <FormLabel>Name</FormLabel>
              <Input value={name} onChange={e => setName(e.target.value)} />
            </FormControl>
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
            <Button type="submit" colorScheme="blue" isLoading={loading}>Create account</Button>
          </Stack>
        </CardBody>
      </Card>
    </Box>
  )
}
