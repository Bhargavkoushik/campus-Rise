import { Box, Radio, RadioGroup, Stack, Text } from '@chakra-ui/react'

export default function QuizQuestion({
  index, question, options, value, onChange
}: { index: number; question: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <Box borderWidth="1px" borderRadius="md" p={4}>
      <Text fontWeight="semibold" mb={2}>{index + 1}. {question}</Text>
      <RadioGroup value={value} onChange={onChange}>
        <Stack>
          {options.map((opt, i) => (
            <Radio key={i} value={String(i)}>{opt}</Radio>
          ))}
        </Stack>
      </RadioGroup>
    </Box>
  )
}
