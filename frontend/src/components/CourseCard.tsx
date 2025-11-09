import { Badge, Button, Card, CardBody, CardHeader, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { Course } from '@/types'
import { Link } from 'react-router-dom'

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Card variant="outline">
      <CardHeader>
        <HStack justify="space-between">
          <Heading as="h3" size="md">{course.title}</Heading>
          <HStack>
            <Badge textTransform="capitalize">{course.category}</Badge>
            <Badge>{course.level}</Badge>
          </HStack>
        </HStack>
        <Text color="gray.500">{course.provider} • {course.duration}</Text>
      </CardHeader>
      <CardBody>
        <Stack gap={3}>
          <Text noOfLines={2}>{course.description}</Text>
          <HStack justify="space-between">
            <Button as="a" href={course.url} target="_blank" size="sm">Open Link</Button>
            <Button as={Link} to={`/courses/${course.id}`} colorScheme="blue" size="sm">Details & Quiz</Button>
          </HStack>
        </Stack>
      </CardBody>
    </Card>
  )
}
