import { Heading, SimpleGrid, Stack, Text, Button, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, Textarea, HStack } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { api } from '@/api/mockApi'
import { Course } from '@/types'
import CourseCard from '@/components/CourseCard'
import { useAuth } from '@/context/AuthContext'

export default function Resources() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.listCourses().then(setCourses).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const onChange = () => { api.listCourses().then(setCourses).catch(() => {}) }
    globalThis.addEventListener('courses:changed', onChange as EventListener)
    return () => { globalThis.removeEventListener('courses:changed', onChange as EventListener) }
  }, [])

  const { user } = useAuth()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure()
  const [title, setTitle] = useState('')
  const [provider, setProvider] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('frontend')
  const [level, setLevel] = useState<'beginner'|'intermediate'|'advanced'>('beginner')
  const [duration, setDuration] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  return (
    <Stack spacing={6}>
      <Heading>Resources</Heading>
      {user && user.role === 'admin' && (
        <Button size="sm" colorScheme="blue" onClick={onOpen}>Post Resource</Button>
      )}
      {loading ? <Text>Loading...</Text> : (
        courses.length === 0 ? <Text>No courses found.</Text> : (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {courses.map(c => (
              <div key={c.id}>
                <CourseCard course={c} />
                {user && user.role === 'admin' && (
                  <HStack mt={2} justify="flex-end">
                    <Button size="sm" variant="outline" onClick={() => {
                      // open edit modal with pre-filled values
                      setEditingId(c.id)
                      setTitle(c.title)
                      setProvider(c.provider ?? '')
                      setUrl(c.url ?? '')
                      setDuration(c.duration ?? '')
                      setCategory(c.category ?? 'frontend')
                      setLevel(c.level ?? 'beginner')
                      setDescription(c.description ?? '')
                      onOpen()
                    }}>Edit</Button>
                    <Button size="sm" colorScheme="red" onClick={async () => {
                      if (!confirm('Delete this resource?')) return
                      await api.deleteCourse(c.id)
                      const cs = await api.listCourses()
                      setCourses(cs)
                    }}>Delete</Button>
                  </HStack>
                )}
              </div>
            ))}
              {user && user.role === 'admin' && (
                <></>
              )}
          </SimpleGrid>
        )
      )}

        <Modal isOpen={isOpen} onClose={() => {
          // clear editing state when closing
          setEditingId(null)
          setTitle('')
          setProvider('')
          setUrl('')
          setDuration('')
          setCategory('frontend')
          setLevel('beginner')
          setDescription('')
          onClose()
        }} isCentered>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>{editingId ? 'Edit Resource' : 'Post Resource'}</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <FormControl mb={2}><FormLabel>Title</FormLabel><Input value={title} onChange={e => setTitle(e.target.value)} /></FormControl>
              <FormControl mb={2}><FormLabel>Provider</FormLabel><Input value={provider} onChange={e => setProvider(e.target.value)} /></FormControl>
              <FormControl mb={2}><FormLabel>URL</FormLabel><Input value={url} onChange={e => setUrl(e.target.value)} /></FormControl>
              <FormControl mb={2}><FormLabel>Duration</FormLabel><Input value={duration} onChange={e => setDuration(e.target.value)} /></FormControl>
              <FormControl mb={2}><FormLabel>Category</FormLabel><Input value={category} onChange={e => setCategory(e.target.value)} /></FormControl>
              <FormControl mb={2}><FormLabel>Level</FormLabel><Input value={level} onChange={e => setLevel(e.target.value as any)} /></FormControl>
              <FormControl mb={2}><FormLabel>Description</FormLabel><Textarea value={description} onChange={e => setDescription(e.target.value)} /></FormControl>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
              <Button colorScheme="blue" onClick={async () => {
                if (!title.trim()) return
                if (editingId) {
                  await api.updateCourse(editingId, { title, provider, url, duration, category: category as any, level, description })
                } else {
                  await api.createCourse({ title, provider, url, duration, category: category as any, level, description })
                }
                const cs = await api.listCourses()
                setCourses(cs)
                // clear editing state
                setEditingId(null)
                setTitle('')
                setProvider('')
                setUrl('')
                setDuration('')
                setCategory('frontend')
                setLevel('beginner')
                setDescription('')
                onClose()
              }}>{editingId ? 'Save' : 'Post'}</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
    </Stack>
  )
}
