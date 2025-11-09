import React, { useEffect, useState, useRef } from 'react'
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
  Progress,
  Checkbox,
  CheckboxGroup,
  useColorModeValue,
  useColorMode,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  useDisclosure,
  useToast,
  Skeleton,
  SkeletonCircle,
  SkeletonText,
  IconButton,
} from '@chakra-ui/react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'
import { EditIcon, SunIcon, MoonIcon } from '@chakra-ui/icons'
import { useAuth } from '@/context/AuthContext'
import { api } from '@/api/mockApi'
import EmptyState from '@/components/EmptyState'

function statusColor(status: string) {
  switch (status) {
    case 'accepted': return 'green'
    case 'under_review': return 'yellow'
    case 'rejected': return 'red'
    default: return 'gray'
  }
}

export default function Profile() {
  const auth = useAuth()
  const user = auth.user
  const cardBg = useColorModeValue('white', 'gray.700')
  const { colorMode, toggleColorMode } = useColorMode()
  const toast = useToast()
  const { isOpen, onOpen, onClose } = useDisclosure()

  type Submission = { takenAt?: string | number; createdAt?: string | number; score?: number; total?: number; courseId?: string }
  type Application = { id: string; opportunity?: { company?: string; title?: string }; status?: string; appliedAt?: string }
  type Course = { id: string; title: string; provider?: string }

  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  // edit form state
  const [isSaving, setIsSaving] = useState(false)
  const [formName, setFormName] = useState('')
  const [formBio, setFormBio] = useState('')
  // use array for selected interests and separate other text
  const [formInterestsSelected, setFormInterestsSelected] = useState<string[]>([])
  const [formOtherInterest, setFormOtherInterest] = useState('')
  const [formResume, setFormResume] = useState('')
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      if (!user) return
      setLoading(true)
      const [subs, apps, cs] = await Promise.all([
        api.listSubmissions(user.id),
        api.myApplications(user.id),
        api.listCourses(user.id)
      ])
      if (!mounted) return
      setSubmissions(subs)
      setApplications(apps)
      setCourses(cs)
      setLoading(false)
    }
    load()
    return () => { mounted = false }
  }, [user])

  // prefill form when user or modal opens
  useEffect(() => {
    if (!user) return
    setFormName(user.name)
    setFormBio(user.bio ?? '')
    setFormInterestsSelected(user.interests ?? [])
    setFormOtherInterest('')
    setFormResume(user.resumeUrl ?? '')
  }, [user, isOpen])

  const handleSave = async () => {
    if (!user) return
    setIsSaving(true)
    try {
      const cleanedInterests = formInterestsSelected.filter(i => i !== 'other')
      if (formOtherInterest.trim()) cleanedInterests.push(formOtherInterest.trim())
      const updated = {
        ...user,
        name: formName,
        bio: formBio,
        interests: cleanedInterests,
        resumeUrl: formResume || undefined
      }
      await auth.update(updated)
      toast({ title: 'Profile updated', status: 'success', duration: 3000, isClosable: true })
      onClose()
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error(msg)
      toast({ title: 'Failed to update profile', status: 'error', description: msg, duration: 3000, isClosable: true })
    } finally {
      setIsSaving(false)
    }
  }

  const INTEREST_OPTIONS = ['frontend', 'backend', 'fullstack', 'data', 'mobile', 'devops', 'design', 'security', 'other']

  const handleFileInputClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !user) return
    setIsUploading(true)
    try {
      const reader = new FileReader()
      const dataUrl = await new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(new Error('Failed to read file'))
        reader.readAsDataURL(file)
      })

      // update user's avatarUrl to the data URL (mock behavior)
      const updated = { ...user, avatarUrl: dataUrl }
      await auth.update(updated)
      toast({ title: 'Photo uploaded', status: 'success', duration: 2500, isClosable: true })
    } catch (err) {
      console.error(err)
      toast({ title: 'Upload failed', status: 'error', duration: 3000, isClosable: true })
    } finally {
      setIsUploading(false)
      // clear the input so same file can be re-selected
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  if (!user) {
    return (
      <Box p={8}>
        <EmptyState title="Not signed in" description="Please log in to view your profile and dashboard." actionText="Login" actionTo="/login" />
      </Box>
    )
  }

  // If logged-in user is admin, render a simplified admin profile view
  if (user.role === 'admin') {
    return (
      <Box p={{ base: 4, md: 8 }}>
        <Stack spacing={6} maxW="720px" mx="auto">
          <HStack justify="space-between">
            <Heading>Admin Profile</Heading>
            <Button leftIcon={<EditIcon />} size="sm" variant="outline" onClick={onOpen}>Edit</Button>
          </HStack>

          <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6} textAlign="center">
            <Avatar size="xl" name={user.name} src={user.avatarUrl} mb={4} />
            <Heading size="md">{user.name}</Heading>
            <Text color="gray.500">{user.email}</Text>
            <Badge mt={2} colorScheme="purple">{user.role}</Badge>
            {user.bio && <Text mt={3}>{user.bio}</Text>}
          </Box>

          <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
            <Heading size="sm">Admin Details</Heading>
            <Text mt={2} color="gray.600">This area is reserved for admin-specific information and controls.</Text>
          </Box>
        </Stack>

        {/* Reuse the edit modal for admin (only name/bio are edited) */}
        <Modal isOpen={isOpen} onClose={onClose} isCentered>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Edit Admin Profile</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <FormControl mb={3}>
                <FormLabel>Name</FormLabel>
                <Input value={formName} onChange={e => setFormName(e.target.value)} />
              </FormControl>
              <FormControl mb={3}>
                <FormLabel>Bio</FormLabel>
                <Textarea value={formBio} onChange={e => setFormBio(e.target.value)} />
              </FormControl>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
              <Button colorScheme="blue" onClick={handleSave} isLoading={isSaving}>Save</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Box>
    )
  }

  return (
    <>
      <Grid templateColumns={{ base: '1fr', md: '320px 1fr' }} gap={6} p={{ base: 4, md: 8 }}>
      {/* Left Sidebar */}
      <VStack align="stretch" spacing={6}>
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <VStack spacing={3} align="center">
            {loading ? <SkeletonCircle size="120px" /> : <Avatar size="xl" name={user.name} src={user.avatarUrl} />}
            {loading ? <SkeletonText noOfLines={1} width="120px" /> : <Heading size="md">{user.name}</Heading>}
            <Badge colorScheme="green">{user.role}</Badge>
            {loading ? <SkeletonText noOfLines={2} /> : <Text textAlign="center" color="gray.500">{user.bio}</Text>}
            <HStack pt={3} spacing={3}>
              <Button leftIcon={<EditIcon />} size="sm" variant="outline" onClick={onOpen}>Edit Profile</Button>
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
              <Heading size="md">{submissions.length}</Heading>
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
        {/* Header row with color mode toggle */}
        <HStack justify="flex-end">
          <IconButton aria-label="Toggle color mode" onClick={toggleColorMode} icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />} />
        </HStack>
        {/* Profile Details Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <HStack justify="space-between">
            <Heading size="md">Profile Details</Heading>
            <Button size="sm" variant="ghost" leftIcon={<EditIcon />} onClick={onOpen}>Edit</Button>
          </HStack>
          <Stack direction={{ base: 'column', md: 'row' }} spacing={6} mt={4}>
            <VStack align="stretch" spacing={3} flex={1}>
              <Text fontSize="sm" color="gray.500">Name</Text>
              <Text fontWeight="semibold">{user.name}</Text>
              <Text fontSize="sm" color="gray.500">Bio</Text>
              <Text>{user.bio}</Text>
            </VStack>
            <VStack align="stretch" spacing={3} w={{ base: '100%', md: '320px' }}>
              <Text fontSize="sm" color="gray.500">Interests</Text>
              <HStack wrap="wrap">
                {user.interests?.map((i: string) => (
                  <Badge key={i} colorScheme="blue">{i}</Badge>
                ))}
              </HStack>
              <Box pt={2}>
                <Button size="sm" variant="outline" onClick={handleFileInputClick} isLoading={isUploading}>Upload Photo</Button>
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
              </Box>
            </VStack>
          </Stack>
        </Box>

        {/* Quiz Performance Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="md" mb={4}>Quiz Performance</Heading>
          <Box height={{ base: '220px', md: '320px' }}>
            {loading ? (
              <Text>Loading...</Text>
            ) : submissions.length === 0 ? (
              <EmptyState title="No quiz attempts yet" description="Take a course quiz and your performance will appear here." actionText="Browse Resources" actionTo="/resources" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={submissions.map(s => {
                    const taken = s.takenAt ?? s.createdAt ?? Date.now()
                    const total = s.total ?? 1
                    const score = s.score ?? 0
                    return { date: new Date(taken as number | string).toLocaleDateString(), score: total ? Math.round((score / total) * 100) : 0 }
                  })} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#3182ce" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </Box>
        </Box>

        {/* Recent Applications Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="md" mb={4}>Recent Applications</Heading>
          {loading ? (
            <SkeletonText noOfLines={4} />
          ) : applications.length === 0 ? (
            <Text color="gray.500">You have not applied to any opportunities yet.</Text>
          ) : (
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
                    <Td>{a.opportunity?.company ?? '—'}</Td>
                    <Td>{a.opportunity?.title ?? '—'}</Td>
                    <Td><Badge colorScheme={statusColor(a.status ?? 'unknown')}>{(a.status ?? 'unknown').replace('_', ' ')}</Badge></Td>
                    <Td>{new Date(a.appliedAt ?? Date.now()).toLocaleDateString()}</Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          )}
        </Box>

        {/* Learning Progress Card */}
        <Box bg={cardBg} borderRadius="lg" boxShadow="sm" p={6}>
          <Heading size="md" mb={4}>Learning Progress</Heading>
          <VStack spacing={4} align="stretch">
            {courses.map((c) => {
              // find a submission for this course to estimate progress
              const sub = submissions.find(s => s.courseId === c.id)
              const percent = sub ? Math.round(((sub.score ?? 0) / (sub.total ?? 1)) * 100) : 0
              return (
                <Box key={c.id}>
                  <HStack justify="space-between">
                    <Text fontWeight="semibold">{c.title}</Text>
                    <Text fontSize="sm" color="gray.500">{c.provider}</Text>
                  </HStack>
                  <Progress value={percent} mt={2} colorScheme="blue" borderRadius="md" />
                </Box>
              )
            })}
          </VStack>
        </Box>
      </VStack>
    </Grid>

    {/* Edit Profile Modal */}
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Profile</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <FormControl mb={3}>
            <FormLabel>Name</FormLabel>
            <Input value={formName} onChange={e => setFormName(e.target.value)} />
          </FormControl>
          <FormControl mb={3}>
            <FormLabel>Bio</FormLabel>
            <Textarea value={formBio} onChange={e => setFormBio(e.target.value)} />
          </FormControl>
          <FormControl mb={3}>
            <FormLabel>Interests</FormLabel>
            <Box>
              {/* CheckboxGroup for multi-select interests */}
              <CheckboxGroup value={formInterestsSelected} onChange={(v: Array<string | number>) => setFormInterestsSelected(Array.isArray(v) ? v.map(String) : [String(v)])}>
                <HStack wrap="wrap">
                  {INTEREST_OPTIONS.map(opt => (
                    <Checkbox key={opt} value={opt}>
                      {opt === 'fullstack' ? 'Fullstack' : opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </Checkbox>
                  ))}
                </HStack>
              </CheckboxGroup>
              {formInterestsSelected.includes('other') && (
                <Input mt={2} placeholder="Add other interest" value={formOtherInterest} onChange={e => setFormOtherInterest(e.target.value)} />
              )}
            </Box>
          </FormControl>
          <FormControl mb={3}>
            <FormLabel>Resume URL</FormLabel>
            <Input value={formResume} onChange={e => setFormResume(e.target.value)} />
          </FormControl>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
          <Button colorScheme="blue" onClick={handleSave} isLoading={isSaving}>Save</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
    </>
  )
}
