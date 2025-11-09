import React, { useEffect, useState } from 'react'
import { Box, Heading, Stack, Table, Thead, Tbody, Tr, Th, Td, Button, HStack, Text, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, Textarea, Select, VStack } from '@chakra-ui/react'
import { Course } from '@/types'
import { api } from '@/api/mockApi'

export default function AdminResources() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)

  const { isOpen, onOpen, onClose } = useDisclosure()
  const [editing, setEditing] = useState<Course | null>(null)
  const [title, setTitle] = useState('')
  const [provider, setProvider] = useState('')
  const [url, setUrl] = useState('')
  const [duration, setDuration] = useState('')
  const [category, setCategory] = useState('frontend')
  const [level, setLevel] = useState<'beginner'|'intermediate'|'advanced'>('beginner')
  const [description, setDescription] = useState('')

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    const cs = await api.listCourses()
    setCourses(cs)
    setLoading(false)
  }

  const openCreate = () => {
    setEditing(null)
    setTitle('')
    setProvider('')
    setUrl('')
    setDuration('')
    setCategory('frontend')
    setLevel('beginner')
    setDescription('')
    onOpen()
  }

  const openEdit = (c: Course) => {
    setEditing(c)
    setTitle(c.title)
    setProvider(c.provider)
    setUrl(c.url)
    setDuration(c.duration)
    setCategory(c.category)
    setLevel(c.level)
    setDescription(c.description)
    onOpen()
  }

  const save = async () => {
    if (editing) {
      await api.updateCourse(editing.id, { title, provider, url, duration, category: category as any, level, description })
    } else {
      await api.createCourse({ title, provider, url, duration, category: category as any, level, description })
    }
    await load()
    onClose()
  }

  const remove = async (id: string) => {
    if (!confirm('Delete resource?')) return
    await api.deleteCourse(id)
    await load()
  }

  return (
    <Stack spacing={6}>
      <HStack justify="space-between">
        <Heading>Admin — Resources</Heading>
        <Button size="sm" colorScheme="blue" onClick={openCreate}>Create</Button>
      </HStack>

      {loading ? <Text>Loading...</Text> : (
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Provider</Th>
                <Th>Level</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {courses.map(c => (
                <Tr key={c.id}>
                  <Td>{c.title}</Td>
                  <Td>{c.provider}</Td>
                  <Td>{c.level}</Td>
                  <Td>
                    <HStack>
                      <Button size="sm" onClick={() => openEdit(c)}>Edit</Button>
                      <Button size="sm" colorScheme="red" onClick={() => remove(c.id)}>Delete</Button>
                    </HStack>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      )}

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{editing ? 'Edit' : 'Create'} Resource</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={3} align="stretch">
              <FormControl><FormLabel>Title</FormLabel><Input value={title} onChange={e => setTitle(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Provider</FormLabel><Input value={provider} onChange={e => setProvider(e.target.value)} /></FormControl>
              <FormControl><FormLabel>URL</FormLabel><Input value={url} onChange={e => setUrl(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Duration</FormLabel><Input value={duration} onChange={e => setDuration(e.target.value)} /></FormControl>
              <HStack>
                <FormControl><FormLabel>Category</FormLabel><Select value={category} onChange={e => setCategory(e.target.value)}><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="fullstack">Fullstack</option></Select></FormControl>
                <FormControl><FormLabel>Level</FormLabel><Select value={level} onChange={e => setLevel(e.target.value as any)}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></Select></FormControl>
              </HStack>
              <FormControl><FormLabel>Description</FormLabel><Textarea value={description} onChange={e => setDescription(e.target.value)} /></FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
            <Button colorScheme="blue" onClick={save}>{editing ? 'Save' : 'Create'}</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Stack>
  )
}
