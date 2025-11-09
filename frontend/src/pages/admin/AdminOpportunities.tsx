import React, { useEffect, useState } from 'react'
import { Box, Heading, Stack, Table, Thead, Tbody, Tr, Th, Td, Button, HStack, Text, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, Select, Textarea, VStack } from '@chakra-ui/react'
import { Opportunity } from '@/types'
import { api } from '@/api/mockApi'

export default function AdminOpportunities() {
  const [opps, setOpps] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)

  const { isOpen, onOpen, onClose } = useDisclosure()
  const [editing, setEditing] = useState<Opportunity | null>(null)
  const [title, setTitle] = useState('')
  const [company, setCompany] = useState('')
  const [location, setLocation] = useState('')
  const [type, setType] = useState<'job'|'internship'>('job')
  const [category, setCategory] = useState('frontend')
  const [description, setDescription] = useState('')
  const [requirements, setRequirements] = useState('')
  const [deadline, setDeadline] = useState('')
  const [questions, setQuestions] = useState<Array<{ id: string; label: string; type: 'text'|'textarea'|'file'; key: string }>>([])
  const [qLabel, setQLabel] = useState('')
  const [qType, setQType] = useState<'text'|'textarea'|'file'>('text')

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    setLoading(true)
    const list = await api.listOpportunities()
    setOpps(list)
    setLoading(false)
  }

  const openCreate = () => {
    setEditing(null)
    setTitle('')
    setCompany('')
    setLocation('')
    setType('job')
    setCategory('frontend')
    setDescription('')
    setRequirements('')
    setDeadline('')
    setQuestions([])
    onOpen()
  }

  const openEdit = (o: Opportunity) => {
    setEditing(o)
    setTitle(o.title)
    setCompany(o.company)
    setLocation(o.location)
    setType(o.type)
    setCategory(o.category)
    setDescription(o.description)
    setRequirements((o.requirements || []).join('\n'))
    setDeadline(o.deadline ?? '')
    setQuestions(o.applicationQuestions ?? [])
    onOpen()
  }

  const save = async () => {
    const reqs = requirements.split('\n').map(s => s.trim()).filter(Boolean)
    if (editing) {
      await api.updateOpportunity(editing.id, { title, company, location, type, category: category as any, description, requirements: reqs, deadline, applicationQuestions: questions })
    } else {
      await api.createOpportunity({ title, company, location, type, category: category as any, description, requirements: reqs, deadline, applicationQuestions: questions })
    }
    await load()
    onClose()
  }

  const remove = async (id: string) => {
    if (!confirm('Delete opportunity?')) return
    await api.deleteOpportunity(id)
    await load()
  }

  return (
    <Stack spacing={6}>
      <HStack justify="space-between">
        <Heading>Admin — Opportunities</Heading>
        <Button size="sm" colorScheme="blue" onClick={openCreate}>Create</Button>
      </HStack>

      {loading ? <Text>Loading...</Text> : (
        <Box overflowX="auto">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Title</Th>
                <Th>Company</Th>
                <Th>Type</Th>
                <Th>Deadline</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {opps.map(o => (
                <Tr key={o.id}>
                  <Td>{o.title}</Td>
                  <Td>{o.company}</Td>
                  <Td>{o.type}</Td>
                  <Td>{o.deadline ?? '—'}</Td>
                  <Td>
                    <HStack>
                      <Button size="sm" onClick={() => openEdit(o)}>Edit</Button>
                      <Button size="sm" colorScheme="red" onClick={() => remove(o.id)}>Delete</Button>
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
          <ModalHeader>{editing ? 'Edit' : 'Create'} Opportunity</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={3} align="stretch">
              <FormControl><FormLabel>Title</FormLabel><Input value={title} onChange={e => setTitle(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Company</FormLabel><Input value={company} onChange={e => setCompany(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Location</FormLabel><Input value={location} onChange={e => setLocation(e.target.value)} /></FormControl>
              <HStack>
                <FormControl><FormLabel>Type</FormLabel><Select value={type} onChange={e => setType(e.target.value as any)}><option value="job">Job</option><option value="internship">Internship</option></Select></FormControl>
                <FormControl><FormLabel>Category</FormLabel><Select value={category} onChange={e => setCategory(e.target.value)}><option value="frontend">Frontend</option><option value="backend">Backend</option><option value="fullstack">Fullstack</option><option value="data">Data</option></Select></FormControl>
              </HStack>
              <FormControl><FormLabel>Description</FormLabel><Textarea value={description} onChange={e => setDescription(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Requirements (one per line)</FormLabel><Textarea value={requirements} onChange={e => setRequirements(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Deadline</FormLabel><Input type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} /></FormControl>

              <FormControl>
                <FormLabel>Application Questions</FormLabel>
                <HStack>
                  <Input placeholder="Label" value={qLabel} onChange={e => setQLabel(e.target.value)} />
                  <Select value={qType} onChange={e => setQType(e.target.value as any)}>
                    <option value="text">Text</option>
                    <option value="textarea">Long text</option>
                    <option value="file">File</option>
                  </Select>
                  <Button onClick={() => {
                    if (!qLabel.trim()) return
                    const id = `q_${questions.length + 1}`
                    setQuestions(prev => [...prev, { id, label: qLabel.trim(), type: qType, key: `k_${Date.now()}` }])
                    setQLabel('')
                  }}>Add</Button>
                </HStack>
                <VStack align="stretch" mt={2}>
                  {questions.map(q => <Text key={q.id}>{q.label} ({q.type})</Text>)}
                </VStack>
              </FormControl>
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
