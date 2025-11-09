import { HStack, Input, Select, Button } from '@chakra-ui/react'
import { useApp } from '@/context/AppContext'

export default function FilterBar() {
  const { filters, setFilters } = useApp()
  return (
    <HStack spacing={3} w="full">
      <Input
        placeholder="Search title or company..."
        value={filters.search}
        onChange={e => setFilters({ search: e.target.value })}
      />
      <Select value={filters.type} onChange={e => setFilters({ type: e.target.value as any })}>
        <option value="all">All Types</option>
        <option value="job">Job</option>
        <option value="internship">Internship</option>
      </Select>
      <Select value={filters.category} onChange={e => setFilters({ category: e.target.value as any })}>
        <option value="all">All Categories</option>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="fullstack">Fullstack</option>
        <option value="data">Data</option>
        <option value="mobile">Mobile</option>
        <option value="devops">DevOps</option>
      </Select>
      <Button variant="ghost" onClick={() => setFilters({ search: '', type: 'all', category: 'all' })}>
        Reset
      </Button>
    </HStack>
  )
}
