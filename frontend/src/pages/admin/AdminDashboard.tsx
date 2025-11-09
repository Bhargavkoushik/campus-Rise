import { Card, CardBody, Heading, SimpleGrid, Stack, Stat, StatHelpText, StatLabel, StatNumber, HStack, Button } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { api } from '@/api/mockApi'

export default function AdminDashboard() {
  const [stats, setStats] = useState<{ users: number; opportunities: number; applications: number; courses: number } | null>(null)

  useEffect(() => {
    api.adminStats().then(setStats)
  }, [])

  return (
    <Stack spacing={6}>
      <Heading>Admin Dashboard</Heading>
      {!stats ? 'Loading...' : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
          <Card><CardBody><Stat><StatLabel>Users</StatLabel><StatNumber>{stats.users}</StatNumber><StatHelpText>Total registered</StatHelpText></Stat></CardBody></Card>
          <Card><CardBody><Stat><StatLabel>Opportunities</StatLabel><StatNumber>{stats.opportunities}</StatNumber><StatHelpText>Active postings</StatHelpText></Stat></CardBody></Card>
          <Card><CardBody><Stat><StatLabel>Applications</StatLabel><StatNumber>{stats.applications}</StatNumber><StatHelpText>Submitted</StatHelpText></Stat></CardBody></Card>
          <Card><CardBody><Stat><StatLabel>Courses</StatLabel><StatNumber>{stats.courses}</StatNumber><StatHelpText>Resources</StatHelpText></Stat></CardBody></Card>
        </SimpleGrid>
      )}
      <Stack spacing={3}>
        <Heading size="sm">Manage</Heading>
        <HStack>
          <Button as={Link} to="/admin/opportunities" size="sm">Opportunities</Button>
          <Button as={Link} to="/admin/resources" size="sm">Resources</Button>
          <Button as={Link} to="/admin/quiz-results" size="sm">Quiz Results</Button>
          <Button as={Link} to="/admin/profile" size="sm">Profile</Button>
        </HStack>
      </Stack>
    </Stack>
  )
}
