import React from 'react'
import {
  Box,
  Avatar,
  Badge,
  Button,
  Heading,
  HStack,
  VStack,
  Stack,
  Text,
  Grid,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  BadgeProps,
  Progress,
  useColorModeValue,
  IconButton,
} from '@chakra-ui/react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'
import { EditIcon } from '@chakra-ui/icons'

// Mock data
const mockUser = {
  id: 'u1',
  name: 'Asha Kumar',
  role: 'student',
  avatarUrl: undefined,
  bio: 'Third year CS student. Interested in frontend and fullstack engineering.',
  interests: ['frontend', 'fullstack'] as string[],
}

const quizHistory = [
  { date: '2025-08-01', score: 72 },
  { date: '2025-08-18', score: 85 },
  { date: '2025-09-05', score: 64 },
  { date: '2025-10-02', score: 78 },
  { date: '2025-10-30', score: 92 },
]

const applications = [
  { id: 'a1', company: 'InnoTech', role: 'Frontend Intern', status: 'under_review', appliedAt: '2025-09-01' },
  { id: 'a2', company: 'CloudWorks', role: 'Backend Intern', status: 'rejected', appliedAt: '2025-08-15' },
  { id: 'a3', company: 'DataFlow', role: 'Data Analyst Intern', status: 'accepted', appliedAt: '2025-07-21' },
]

const courses = [
  { id: 'c1', title: 'React for Beginners', provider: 'Coursera', progress: 80 },
  { id: 'c2', title: 'Node.js & Express', provider: 'Udemy', progress: 45 },
  { id: 'c3', title: 'Intro to Data Structures', provider: 'edX', progress: 20 },
]

function statusColor(status: string): BadgeProps['colorScheme'] {
  switch (status) {
    case 'accepted': return 'green'
    case 'under_review': return 'yellow'
    case 'rejected': return 'red'
    default: return 'gray'
  }
}

export default function ProfileDashboard() {
  const cardBg = useColorModeValue('white', 'gray.700')

  return (
    <Grid templateColumns={{ base: '1fr', md: '320px 1fr' }} gap={6} p={{ base: 4, md: 8 }}>
      {/* Left Sidebar */}
      <VStack align="stretch" spacing={6}>
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <VStack spacing={3} align="center">
            <Avatar size="xl" name={mockUser.name} src={mockUser.avatarUrl} />
            <Heading size="md">{mockUser.name}</Heading>
            <Badge colorScheme="green">{mockUser.role}</Badge>
            <Text textAlign="center" color="gray.500">{mockUser.bio}</Text>
            <HStack pt={3} spacing={3}>
              <Button leftIcon={<EditIcon />} size="sm" variant="outline">Edit Profile</Button>
            </HStack>
          </VStack>
        </Box>

        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="sm" mb={3}>Quick Stats</Heading>
          <HStack justify="space-between">
            <VStack>
              <Text fontSize="sm" color="gray.500">Applications</Text>
              <Heading size="md">{applications.length}</Heading>
            </VStack>
            <VStack>
              <Text fontSize="sm" color="gray.500">Quizzes</Text>
              <Heading size="md">{quizHistory.length}</Heading>
            </VStack>
            <VStack>
              <Text fontSize="sm" color="gray.500">Courses</Text>
              <Heading size="md">{courses.length}</Heading>
            </VStack>
          </HStack>
        </Box>
      </VStack>

      {/* Right Main Section */}
      <VStack align="stretch" spacing={6} maxH="80vh" overflowY="auto">
        {/* Profile Details Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <HStack justify="space-between">
            <Heading size="md">Profile Details</Heading>
            <IconButton aria-label="Edit profile" icon={<EditIcon />} variant="ghost" />
          </HStack>
          <Stack direction={{ base: 'column', md: 'row' }} spacing={6} mt={4}>
            <VStack align="stretch" spacing={3} flex={1}>
              <Text fontSize="sm" color="gray.500">Name</Text>
              <Text fontWeight="semibold">{mockUser.name}</Text>
              <Text fontSize="sm" color="gray.500">Bio</Text>
              <Text>{mockUser.bio}</Text>
            </VStack>
            <VStack align="stretch" spacing={3} w={{ base: '100%', md: '320px' }}>
              <Text fontSize="sm" color="gray.500">Interests</Text>
              <HStack wrap="wrap">
                {mockUser.interests.map(i => (
                  <Badge key={i} colorScheme="blue">{i}</Badge>
                ))}
              </HStack>
              <Box pt={2}>
                <Button size="sm" variant="outline">Upload Photo</Button>
              </Box>
            </VStack>
          </Stack>
        </Box>

        {/* Quiz Performance Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="md" mb={4}>Quiz Performance</Heading>
          <Box height={{ base: '220px', md: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={quizHistory} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3182ce" strokeWidth={3} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Box>

        {/* Recent Applications Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="md" mb={4}>Recent Applications</Heading>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Company</Th>
                <Th>Role</Th>
                <Th>Status</Th>
                <Th>Applied</Th>
              </Tr>
            </Thead>
            <Tbody>
              {applications.map(a => (
                <Tr key={a.id}>
                  <Td>{a.company}</Td>
                  <Td>{a.role}</Td>
                  <Td><Badge colorScheme={statusColor(a.status)}>{a.status.replace('_', ' ')}</Badge></Td>
                  <Td>{a.appliedAt}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>

        {/* Learning Progress Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="md" mb={4}>Learning Progress</Heading>
          <VStack spacing={4} align="stretch">
            {courses.map(c => (
              <Box key={c.id}>
                <HStack justify="space-between">
                  <Text fontWeight="semibold">{c.title}</Text>
                  <Text fontSize="sm" color="gray.500">{c.provider}</Text>
                </HStack>
                <Progress value={c.progress} mt={2} colorScheme="blue" borderRadius="md" />
              </Box>
            ))}
          </VStack>
        </Box>
      </VStack>
    </Grid>
  )
}
