import { Badge, Card, CardBody, Heading, HStack, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { api } from '@/api/mockApi'
import { useAuth } from '@/context/AuthContext'
import { Application, Opportunity } from '@/types'
import { Link } from 'react-router-dom'

type Row = Application & { opportunity: Opportunity }

export default function MyApplications() {
  const { user } = useAuth()
  const [items, setItems] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    api.myApplications(user.id).then(setItems).finally(() => setLoading(false))
  }, [user])

  return (
    <Stack spacing={6}>
      <Heading>My Applications</Heading>
      {loading ? <Text>Loading...</Text> : (
        items.length === 0 ? <Text>No applications yet.</Text> : (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {items.map(r => (
              <Card key={r.id} variant="outline">
                <CardBody>
                  <HStack justify="space-between" mb={2}>
                    <Heading as={Link} to={`/opportunities/${r.opportunity.id}`} size="sm">{r.opportunity.title}</Heading>
                    <Badge colorScheme="blue" textTransform="capitalize">{r.status.replace('_', ' ')}</Badge>
                  </HStack>
                  <Text color="gray.500">{r.opportunity.company} • {r.opportunity.location}</Text>
                  <Text fontSize="sm" mt={2}>Applied on {new Date(r.appliedAt).toLocaleDateString()}</Text>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        )
      )}
    </Stack>
  )
}
