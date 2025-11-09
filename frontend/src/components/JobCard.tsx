import { Badge, Box, Button, Card, CardBody, CardHeader, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { Opportunity } from '@/types'
import { Link } from 'react-router-dom'

export default function JobCard({ opp }: { opp: Opportunity }) {
  return (
    <Card variant="outline">
      <CardHeader>
        <HStack justify="space-between">
          <Box>
            <Heading as="h3" size="md">{opp.title}</Heading>
            <Text color="gray.500">{opp.company} • {opp.location}</Text>
          </Box>
          <HStack>
            <Badge colorScheme={opp.type === 'job' ? 'green' : 'purple'} textTransform="capitalize">{opp.type}</Badge>
            <Badge textTransform="capitalize">{opp.category}</Badge>
          </HStack>
        </HStack>
      </CardHeader>
      <CardBody>
        <Stack gap={3}>
          <Text noOfLines={2}>{opp.description}</Text>
          <HStack justify="space-between">
            <Text fontWeight="semibold">{opp.stipendOrCTC ?? '—'}</Text>
            <HStack>
              {opp.applied && <Badge colorScheme="blue">Applied</Badge>}
              <Button as={Link} to={`/opportunities/${opp.id}`} colorScheme="blue" size="sm">
                View Details
              </Button>
            </HStack>
          </HStack>
        </Stack>
      </CardBody>
    </Card>
  )
}
