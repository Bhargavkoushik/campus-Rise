import { Box, Button, Heading, Stack, Text } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

export default function EmptyState({
  title,
  description,
  actionText,
  actionTo
}: { title: string; description?: string; actionText?: string; actionTo?: string }) {
  return (
    <Box borderWidth="1px" borderRadius="lg" p={8} textAlign="center">
      <Stack spacing={3} align="center">
        <Heading size="md">{title}</Heading>
        {description && <Text color="gray.500">{description}</Text>}
        {actionText && actionTo && (
          <Button as={Link} to={actionTo} colorScheme="blue">{actionText}</Button>
        )}
      </Stack>
    </Box>
  )
}
