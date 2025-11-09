import { Alert, AlertIcon, Box, Button, Heading, Stack, Text } from '@chakra-ui/react'
import { useLocation, useNavigate, useParams, Link } from 'react-router-dom'
import { QuizSubmission } from '@/types'

export default function QuizResult() {
  const { id: courseId } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const res = state as QuizSubmission | null

  if (!res) {
    return (
      <Stack>
        <Text>No result found. Please take the quiz first.</Text>
        <Button as={Link} to={`/courses/${courseId}/quiz`} colorScheme="blue">Go to Quiz</Button>
      </Stack>
    )
  }

  return (
    <Stack spacing={6}>
      <Heading>Quiz Result</Heading>
      <Alert status={res.passed ? 'success' : 'error'}>
        <AlertIcon />
        {res.passed ? 'Congratulations! You passed.' : 'You did not pass this time.'}
      </Alert>
      <Box>
        <Text>Score: {res.score}</Text>
      </Box>
      <Button onClick={() => navigate('/resources')}>Back to Resources</Button>
    </Stack>
  )
}
