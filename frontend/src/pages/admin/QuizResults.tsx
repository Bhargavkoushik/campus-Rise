import { Box, Heading, Stack, Table, Thead, Tbody, Tr, Th, Td, Text } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { api } from '@/api/mockApi'

export default function QuizResults() {
  const [subs, setSubs] = useState<any[]>([])

  useEffect(() => {
    api.listAllSubmissions().then(setSubs)
  }, [])

  return (
    <Stack spacing={6}>
      <Heading>All Quiz Submissions</Heading>
      {subs.length === 0 ? <Text>No submissions yet</Text> : (
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>User ID</Th>
                <Th>Course</Th>
                <Th>Score</Th>
                <Th>Passed</Th>
              </Tr>
            </Thead>
            <Tbody>
              {subs.map(s => (
                <Tr key={s.id}>
                  <Td>{s.userId}</Td>
                  <Td>{s.courseTitle}</Td>
                  <Td>{s.score}/{s.total}</Td>
                  <Td>{s.passed ? 'Yes' : 'No'}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      )}
    </Stack>
  )
}
