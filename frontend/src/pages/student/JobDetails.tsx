import { Badge, Box, Button, Heading, HStack, ListItem, Stack, Text, UnorderedList, useToast, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, Textarea, useDisclosure } from '@chakra-ui/react'
import { useEffect, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Opportunity } from '@/types'
import { api } from '@/api/mockApi'
import { useAuth } from '@/context/AuthContext'

export default function JobDetails() {
  const { id } = useParams()
  const [opp, setOpp] = useState<Opportunity | null>(null)
  const [loading, setLoading] = useState(true)
  const toast = useToast()
  const { user } = useAuth()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isEditOpen, onOpen: onEditOpen, onClose: onEditClose } = useDisclosure()
  const [editTitle, setEditTitle] = useState('')
  const [editDesc, setEditDesc] = useState('')
  const [collegeName, setCollegeName] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [why, setWhy] = useState('')
  const [extraAnswers, setExtraAnswers] = useState<Record<string, string>>({})
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [storedResume, setStoredResume] = useState<{ id: string; fileName: string; size: number; mimeType?: string; url?: string } | null>(null)
  const [useStoredResume, setUseStoredResume] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const MAX_RESUME_BYTES = 5 * 1024 * 1024 // 5 MB

  useEffect(() => {
    if (!id) return
    setLoading(true)
    api.getOpportunity(id).then(o => {
      setOpp(o ?? null)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [id])

  useEffect(() => {
    if (!user) return
    setFullName(user.name)
    setEmail(user.email)
  }, [user])

  useEffect(() => {
    // when modal opens, load stored resume metadata
    if (!isOpen || !user) return
    api.getStoredResume(user.id).then(r => {
      if (r) {
        setStoredResume({ id: r.id, fileName: r.fileName, size: r.size, mimeType: r.mimeType, url: r.url })
        setUseStoredResume(true)
      } else {
        setStoredResume(null)
        setUseStoredResume(false)
      }
    }).catch(() => {
      setStoredResume(null)
      setUseStoredResume(false)
    })
  }, [isOpen, user])

  const openApply = () => {
    if (!user) {
      toast({ title: 'Please login to apply', status: 'warning' })
      return
    }
    onOpen()
  }

  const onSelectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f || !user) return
    if (f.size > MAX_RESUME_BYTES) {
      toast({ title: 'Resume exceeds 5 MB limit', status: 'error' })
      return
    }
    // read as data URL to store in mock storage
    const reader = new FileReader()
    try {
      const dataUrl: string = await new Promise((res, rej) => {
        reader.onload = () => res(reader.result as string)
        reader.onerror = () => rej(new Error('file read error'))
        reader.readAsDataURL(f)
      })
      const uploaded = await api.uploadResume(user.id, { fileName: f.name, size: f.size, mimeType: f.type, dataUrl })
      setStoredResume({ id: uploaded.id, fileName: uploaded.fileName, size: uploaded.size, mimeType: uploaded.mimeType, url: uploaded.url })
      setUseStoredResume(true)
      setResumeFile(null)
      toast({ title: 'Resume uploaded and saved', status: 'success' })
    } catch (err) {
      console.error(err)
      toast({ title: 'Failed to upload resume', status: 'error' })
    }
  }

  const submitApplication = async () => {
    if (!user || !opp) return
    // allow submit only if stored resume exists (we upload immediately when file is selected)
    if (!storedResume) {
      toast({ title: 'Please upload your resume', status: 'error' })
      return
    }
    if (!collegeName.trim() || !fullName.trim() || !email.trim() || !why.trim()) {
      toast({ title: 'Please fill all fields', status: 'error' })
      return
    }
    setSubmitting(true)
    try {
      // use stored resume metadata (uploadResume stores it and returns a stable url)
      await api.apply(user.id, opp.id, {
        resume: { fileName: storedResume.fileName, size: storedResume.size, mimeType: storedResume.mimeType, url: storedResume.url },
        applicantInfo: { fullName, collegeName, email, why },
        // include any extra dynamic answers
        applicantAnswers: extraAnswers
      })
  const fresh = await api.getOpportunity(opp.id)
      setOpp(fresh ?? opp)
      toast({ title: 'Application submitted', status: 'success' })
      onClose()
    } catch (err) {
      console.error(err)
      toast({ title: 'Failed to submit application', status: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Text>Loading...</Text>
  if (!opp) return <Text>Opportunity not found</Text>

  return (
    <Stack spacing={5}>
      <HStack justify="space-between">
        <Box>
          <Heading>{opp.title}</Heading>
          <Text color="gray.500">{opp.company} • {opp.location}</Text>
        </Box>
        <HStack>
          <Badge textTransform="capitalize">{opp.type}</Badge>
          <Badge textTransform="capitalize">{opp.category}</Badge>
          {opp.applied && <Badge colorScheme="blue">Applied</Badge>}
        </HStack>
      </HStack>
      <Text whiteSpace="pre-wrap">{opp.description}</Text>
      <Box>
        <Heading size="md" mb={2}>Requirements</Heading>
        <UnorderedList>
          {opp.requirements.map((r, i) => <ListItem key={i}>{r}</ListItem>)}
        </UnorderedList>
      </Box>
      <HStack>
        <Button colorScheme="blue" onClick={openApply} isDisabled={!user || opp.applied}>
          {opp.applied ? 'Already Applied' : 'Apply'}
        </Button>
        {/* Admin: edit opportunity */}
        {user && user.role === 'admin' && (
          <>
            <Button variant="outline" onClick={() => {
              setEditTitle(opp.title)
              setEditDesc(opp.description)
              onEditOpen()
            }}>Edit</Button>
            <Modal isOpen={isEditOpen} onClose={() => {
              setEditTitle('')
              setEditDesc('')
              onEditClose()
            }} isCentered>
              <ModalOverlay />
              <ModalContent>
                <ModalHeader>Edit Opportunity</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <FormControl mb={3}><FormLabel>Title</FormLabel><Input value={editTitle} onChange={e => setEditTitle(e.target.value)} /></FormControl>
                  <FormControl mb={3}><FormLabel>Description</FormLabel><Textarea value={editDesc} onChange={e => setEditDesc(e.target.value)} /></FormControl>
                </ModalBody>
                <ModalFooter>
                  <Button variant="ghost" mr={3} onClick={() => { setEditTitle(''); setEditDesc(''); onEditClose() }}>Cancel</Button>
                  <Button colorScheme="blue" onClick={async () => {
                    if (!editTitle.trim()) return
                    try {
                      await api.updateOpportunity(opp.id, { title: editTitle, description: editDesc })
                      const freshOpp = await api.getOpportunity(opp.id)
                      setOpp(freshOpp ?? opp)
                      toast({ title: 'Updated', status: 'success' })
                    } catch (err) {
                      console.error(err)
                      toast({ title: 'Failed to update', status: 'error' })
                    } finally {
                      setEditTitle('')
                      setEditDesc('')
                      onEditClose()
                    }
                  }}>Save</Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </>
        )}
      </HStack>

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Apply to {opp?.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormControl mb={3} isRequired>
              <FormLabel>Full name</FormLabel>
              <Input value={fullName} onChange={e => setFullName(e.target.value)} />
            </FormControl>
            <FormControl mb={3} isRequired>
              <FormLabel>Email</FormLabel>
              <Input value={email} onChange={e => setEmail(e.target.value)} />
            </FormControl>
            <FormControl mb={3} isRequired>
              <FormLabel>College / Institution</FormLabel>
              <Input value={collegeName} onChange={e => setCollegeName(e.target.value)} />
            </FormControl>
            <FormControl mb={3} isRequired>
              <FormLabel>Why are you interested?</FormLabel>
              <Textarea value={why} onChange={e => setWhy(e.target.value)} />
            </FormControl>

            {/* render dynamic application questions if any */}
            {opp.applicationQuestions?.map(q => (
              <FormControl mb={3} key={q.id} isRequired>
                <FormLabel>{q.label}</FormLabel>
                {q.type === 'text' && <Input value={extraAnswers[q.key] ?? ''} onChange={e => setExtraAnswers(prev => ({ ...prev, [q.key]: e.target.value }))} />}
                {q.type === 'textarea' && <Textarea value={extraAnswers[q.key] ?? ''} onChange={e => setExtraAnswers(prev => ({ ...prev, [q.key]: e.target.value }))} />}
                {q.type === 'file' && <Text color="gray.500">Please upload a file via resume upload (file fields are not separately stored in this mock)</Text>}
              </FormControl>
            ))}
            <FormControl mb={3} isRequired>
              <FormLabel>Resume (PDF/DOCX, max 5 MB)</FormLabel>
              {storedResume ? (
                <Box>
                  <Text fontSize="sm">Using saved resume: <strong>{storedResume.fileName}</strong></Text>
                  <HStack mt={2} spacing={2}>
                    <Button size="sm" onClick={() => setUseStoredResume(true)} variant={useStoredResume ? 'solid' : 'outline'}>Use saved</Button>
                    <Button size="sm" onClick={async () => { if (!user) return; await api.deleteStoredResume(user.id); setStoredResume(null); setUseStoredResume(false); toast({ title: 'Saved resume removed', status: 'info' }) }} colorScheme="red">Remove saved</Button>
                  </HStack>
                  <Text mt={2} fontSize="sm" color="gray.500">Or upload a new resume to replace it.</Text>
                </Box>
              ) : (
                <Text color="gray.500">No saved resume</Text>
              )}
              <Box mt={2}>
                <Input type="file" ref={fileRef} accept=".pdf,application/pdf, .doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={onSelectFile} />
              </Box>
            </FormControl>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
            <Button colorScheme="blue" onClick={submitApplication} isLoading={submitting}>Submit Application</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Stack>
  )
}
