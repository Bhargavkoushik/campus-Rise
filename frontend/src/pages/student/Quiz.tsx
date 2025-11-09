import { Alert, AlertIcon, Box, Button, Heading, Stack, Text, useToast, useDisclosure, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, VStack } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '@/api/mockApi'
import { QuizQuestion as TQ } from '@/types'
import QuizQuestion from '@/components/QuizQuestion'
import { useAuth } from '@/context/AuthContext'

export default function Quiz() {
  const { id: courseId } = useParams()
  const [questions, setQuestions] = useState<TQ[]>([])
  const [answers, setAnswers] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isOpen: isAddOpen, onOpen: onAddOpen, onClose: onAddClose } = useDisclosure()
  const [newQ, setNewQ] = useState('')
  const [newOptions, setNewOptions] = useState('')
  const [newAnswerIndex, setNewAnswerIndex] = useState('0')

  useEffect(() => {
    if (!courseId) return
    setLoading(true)
    api.listQuizQuestions(courseId).then(qs => {
      setQuestions(qs)
      setAnswers(Array(qs.length).fill(''))
    }).finally(() => setLoading(false))
  }, [courseId])

  const submit = async () => {
    if (!user || !courseId) return
    if (answers.some(a => a === '')) {
      toast({ title: 'Please answer all questions', status: 'warning' })
      return
    }
    const selected = answers.map(a => parseInt(a, 10))
    const res = await api.submitQuiz({ courseId, userId: user.id, selected })
    navigate(`/courses/${courseId}/quiz/result`, { state: res })
  }

  if (loading) return <Text>Loading...</Text>

  return (
    <Stack spacing={6}>
      <Heading>Quiz</Heading>
      {user && user.role === 'admin' && (
        <Button size="sm" onClick={onAddOpen}>Add Question</Button>
      )}
      {questions.length === 0 ? (
        <Alert status="info"><AlertIcon />No questions available.</Alert>
      ) : (
        <>
          <Stack spacing={4}>
            {questions.map((q, i) => (
              <QuizQuestion
                key={q.id}
                index={i}
                question={q.question}
                options={q.options}
                value={answers[i]}
                onChange={(v) => setAnswers(prev => prev.map((p, idx) => idx === i ? v : p))}
              />
            ))}
          </Stack>
          <Box>
            <Button colorScheme="blue" onClick={submit}>Submit</Button>
          </Box>
        </>
      )}

      {/* Add Question Modal (admin) */}
      <Modal isOpen={isAddOpen} onClose={onAddClose} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add Question</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={3}>
              <FormControl><FormLabel>Question</FormLabel><Input value={newQ} onChange={e => setNewQ(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Options (comma separated)</FormLabel><Input value={newOptions} onChange={e => setNewOptions(e.target.value)} /></FormControl>
              <FormControl><FormLabel>Answer Index (0-based)</FormLabel><Input value={newAnswerIndex} onChange={e => setNewAnswerIndex(e.target.value)} /></FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onAddClose}>Cancel</Button>
            <Button colorScheme="blue" onClick={async () => {
              if (!courseId) return
              const opts = newOptions.split(',').map(s => s.trim()).filter(Boolean)
              const q = await api.createQuizQuestion({ courseId, question: newQ, options: opts, answerIndex: parseInt(newAnswerIndex, 10) })
              const qs = await api.listQuizQuestions(courseId)
              setQuestions(qs)
              onAddClose()
            }}>Add</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Stack>
  )
}
