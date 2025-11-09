import { SimpleGrid, Stack, Heading, Text, Button, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, Select, Textarea, VStack, HStack } from '@chakra-ui/react'
import FilterBar from '@/components/FilterBar'
import JobCard from '@/components/JobCard'
import { useEffect, useMemo, useState } from 'react'
import { Opportunity } from '@/types'
import { api } from '@/api/mockApi'
import { useApp } from '@/context/AppContext'
import { useAuth } from '@/context/AuthContext'

export default function Opportunities() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<Opportunity[]>([])
  const [page, setPage] = useState(1)
  const pageSize = 6
  const { filters } = useApp()

  useEffect(() => {
    let active = true
    setLoading(true)
    api.listOpportunities().then(opps => {
      if (!active) return
      setData(opps)
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })
    const onChange = () => {
      // refresh when admin updates opportunities elsewhere
      api.listOpportunities().then(opps => { setData(opps) }).catch(() => {})
    }
    globalThis.addEventListener('opportunities:changed', onChange as EventListener)
    return () => { active = false; globalThis.removeEventListener('opportunities:changed', onChange as EventListener) }
  }, [])

  // admin create modal state
  const { isOpen: isCreateOpen, onOpen: onCreateOpen, onClose: onCreateClose } = useDisclosure()
  const [newTitle, setNewTitle] = useState('')
  const [newCompany, setNewCompany] = useState('')
  const [newLocation, setNewLocation] = useState('')
  const [newType, setNewType] = useState<'job' | 'internship'>('job')
  const [newCategory, setNewCategory] = useState<string>('frontend')
  const [newDescription, setNewDescription] = useState('')
  const [newRequirements, setNewRequirements] = useState('')
  const [newDeadline, setNewDeadline] = useState('')
  const [newQuestions, setNewQuestions] = useState<Array<{ id: string; label: string; type: 'text'|'textarea'|'file'; key: string }>>([])
  const [qLabel, setQLabel] = useState('')
  const [qType, setQType] = useState<'text'|'textarea'|'file'>('text')
  const { user } = useAuth()

  const filtered = useMemo(() => {
    return data.filter(o => {
      const s = filters.search.toLowerCase()
      const matchSearch = !s || o.title.toLowerCase().includes(s) || o.company.toLowerCase().includes(s)
      const matchType = filters.type === 'all' || o.type === filters.type
      const matchCat = filters.category === 'all' || o.category === filters.category
      return matchSearch && matchType && matchCat
    })
  }, [data, filters])

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page])

  return (
    <Stack spacing={6}>
      <Heading>Opportunities</Heading>
      {user && user.role === 'admin' && (
        <Button size="sm" colorScheme="blue" onClick={onCreateOpen}>Post Opportunity</Button>
      )}
      <FilterBar />
      {loading ? <Text>Loading...</Text> : (
        filtered.length === 0 ? <Text>No opportunities found.</Text> : (
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {paginated.map(o => <JobCard key={o.id} opp={o} />)}
          </SimpleGrid>
        )
      )}

      {/* Create Opportunity Modal (admin) */}
      <Modal isOpen={isCreateOpen} onClose={onCreateClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Post Opportunity</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={3} align="stretch">
              <FormControl>
                <FormLabel>Title</FormLabel>
                <Input value={newTitle} onChange={e => setNewTitle(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Company</FormLabel>
                <Input value={newCompany} onChange={e => setNewCompany(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Location</FormLabel>
                <Input value={newLocation} onChange={e => setNewLocation(e.target.value)} />
              </FormControl>
              <HStack>
                <FormControl>
                  <FormLabel>Type</FormLabel>
                  <Select value={newType} onChange={e => setNewType(e.target.value as any)}>
                    <option value="job">Job</option>
                    <option value="internship">Internship</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel>Category</FormLabel>
                  <Select value={newCategory} onChange={e => setNewCategory(e.target.value)}>
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="fullstack">Fullstack</option>
                    <option value="data">Data</option>
                    <option value="mobile">Mobile</option>
                    <option value="devops">DevOps</option>
                  </Select>
                </FormControl>
              </HStack>
              <FormControl>
                <FormLabel>Description</FormLabel>
                <Textarea value={newDescription} onChange={e => setNewDescription(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Requirements (one per line)</FormLabel>
                <Textarea value={newRequirements} onChange={e => setNewRequirements(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Application Deadline</FormLabel>
                <Input type="datetime-local" value={newDeadline} onChange={e => setNewDeadline(e.target.value)} />
              </FormControl>
              <FormControl>
                <FormLabel>Application Questions (optional)</FormLabel>
                <HStack>
                  <Input placeholder="Question label" value={qLabel} onChange={e => setQLabel(e.target.value)} />
                  <Select value={qType} onChange={e => setQType(e.target.value as any)}>
                    <option value="text">Text</option>
                    <option value="textarea">Long text</option>
                    <option value="file">File</option>
                  </Select>
                  <Button onClick={() => {
                    if (!qLabel.trim()) return
                    const id = `q_${newQuestions.length + 1}`
                    setNewQuestions(prev => [...prev, { id, label: qLabel.trim(), type: qType, key: `q_${Date.now()}` }])
                    setQLabel('')
                  }}>Add</Button>
                </HStack>
                <VStack align="stretch" mt={2}>
                  {newQuestions.map(q => <Text key={q.id}>{q.label} ({q.type})</Text>)}
                </VStack>
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onCreateClose}>Cancel</Button>
            <Button colorScheme="blue" onClick={async () => {
              const reqs = newRequirements.split('\n').map(s => s.trim()).filter(Boolean)
              const created = await api.createOpportunity({ title: newTitle, company: newCompany, location: newLocation, type: newType, category: newCategory as any, description: newDescription, requirements: reqs, deadline: newDeadline, applicationQuestions: newQuestions })
              // refresh list
              const opps = await api.listOpportunities()
              setData(opps)
              onCreateClose()
            }}>Post</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Stack>
  )
}
