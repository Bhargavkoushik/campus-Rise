import { Badge, Box, Button, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '@/api/mockApi'
import { Course } from '@/types'

export default function CourseDetails() {
  const { id } = useParams()
  const [course, setCourse] = useState<Course | null>(null)

  useEffect(() => {
    if (!id) return
    api.getCourse(id).then(c => setCourse(c ?? null))
  }, [id])

  if (!course) return <Text>Loading...</Text>

  return (
    <Stack spacing={5}>
      <HStack justify="space-between">
        <Box>
          <Heading>{course.title}</Heading>
          <Text color="gray.500">{course.provider} • {course.duration}</Text>
        </Box>
        <HStack>
          <Badge textTransform="capitalize">{course.category}</Badge>
          <Badge>{course.level}</Badge>
        </HStack>
      </HStack>
      <Text>{course.description}</Text>
      <HStack>
        <Button as="a" href={course.url} target="_blank">Open Resource</Button>
        <Button as={Link} to={`/courses/${course.id}/quiz`} colorScheme="blue">Take Quiz</Button>
      </HStack>
    </Stack>
  )
}
