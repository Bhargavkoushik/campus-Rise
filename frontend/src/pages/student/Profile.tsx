import React, { useContext, useEffect, useState, useRef } from 'react';
import {
  Box,
  Stack,
  Grid,
  Input,
  Textarea,
  Checkbox,
  CheckboxGroup,
  Button,
  Heading,
  Avatar,
  Badge,
  IconButton,
  Skeleton,
  useToast,
  useColorModeValue,
  HStack,
  VStack,
  Text,
} from '@chakra-ui/react';
import { EditIcon, CheckIcon, CloseIcon, AttachmentIcon } from '@chakra-ui/icons';
import { useAuth } from '../../context/AuthContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const INTEREST_OPTIONS = ['Frontend', 'Backend', 'Fullstack', 'Data', 'Mobile', 'DevOps'];

const Profile: React.FC = () => {
  const { user, update } = useAuth();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);
  const [submissions, setSubmissions] = useState<Array<{ date: string; score: number }>>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const cardBg = useColorModeValue('white', 'gray.700');
  const cardShadow = useColorModeValue('sm', 'sm-dark');

  useEffect(() => {
    let mounted = true;

    const fetchProfileAndSubmissions = async () => {
      try {
        setLoading(true);
        // If AuthContext already has user, use it to populate form immediately
        if (user) {
          setName(user.name || '');
          setBio(user.bio || '');
          setInterests(user.interests || []);
          setAvatarUrl(user.avatarUrl || user.resumeUrl || undefined);
        }

        // Fetch latest profile from backend (best-effort)
        const profileRes = await fetch('/api/users/profile');
        if (profileRes.ok) {
          const data = await profileRes.json();
          if (!mounted) return;
          const u = data.user || data;
          setName(u.name || '');
          setBio(u.bio || '');
          setInterests(u.interests || []);
          setAvatarUrl(u.avatarUrl || u.resumeUrl || undefined);
          // update context if update available
          if (update) update(u);
        }

        // Fetch quiz submissions
        const qres = await fetch('/api/quiz/submissions');
        if (qres.ok) {
          const qdata = await qres.json();
          if (!mounted) return;
          // Expecting array of submissions with score and takenAt/date
          const list = Array.isArray(qdata) ? qdata : qdata.submissions || [];
            type RawSubmission = { takenAt?: string | number; createdAt?: string | number; date?: string; score?: number; points?: number };
            const mapped = list.map((s: RawSubmission) => ({
              date: new Date(s.takenAt || s.createdAt || s.date || Date.now()).toLocaleDateString(),
              score: Number(s.score ?? s.points ?? 0),
            }));
          setSubmissions(mapped.reverse());
        }
      } catch (err: unknown) {
          // safe stringify error
          const msg = err instanceof Error ? err.message : String(err);
          console.error(msg);
        } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchProfileAndSubmissions();
    return () => {
      mounted = false;
    };
  }, [user, update]);

  const handleSave = async () => {
    try {
      const payload: { name: string; bio: string; interests: string[]; avatarUrl?: string } = { name, bio, interests };
      if (avatarUrl) payload.avatarUrl = avatarUrl;
      const res = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to save profile');
      const data = await res.json();
      toast({ title: 'Profile updated', status: 'success', duration: 3000, isClosable: true });
      setIsEditing(false);
  if (update && data.user) update(data.user);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(msg);
      toast({ title: 'Error', description: msg || 'Unable to save', status: 'error', duration: 4000, isClosable: true });
    }
  };

  const handleUploadClick = () => {
    if (!fileInputRef.current) return;
    fileInputRef.current.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
  const cloudName = (import.meta as any).env.VITE_CLOUDINARY_CLOUD_NAME || (import.meta as any).env.REACT_APP_CLOUDINARY_CLOUD_NAME;
  const preset = (import.meta as any).env.VITE_CLOUDINARY_UPLOAD_PRESET || (import.meta as any).env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;
    if (!cloudName || !preset) {
      toast({ title: 'Cloudinary not configured', description: 'Set REACT_APP_CLOUDINARY_CLOUD_NAME and REACT_APP_CLOUDINARY_UPLOAD_PRESET', status: 'warning' });
      return;
    }
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('upload_preset', preset);
      const upl = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: form,
      });
      const j = await upl.json();
      if (j.secure_url) {
        setAvatarUrl(j.secure_url);
        toast({ title: 'Avatar uploaded', status: 'success' });
      } else {
        throw new Error('Upload failed');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(msg);
      toast({ title: 'Upload failed', description: msg || 'Could not upload', status: 'error' });
    }
  };

  const roleColor = (r: string) => (r === 'admin' ? 'red' : 'green');

  return (
    <Box p={{ base: 4, md: 8 }}>
      <Stack spacing={6}>
        <Box bg={cardBg} boxShadow={cardShadow} borderRadius="lg" p={6}>
          <HStack justifyContent="space-between" alignItems="flex-start">
            <Heading size="md">My Profile</Heading>
            <HStack>
              {loading ? (
                <Skeleton height="40px" width="40px" />
              ) : (
                <Badge colorScheme={roleColor(user?.role || 'student')}>{(user && user.role) || 'student'}</Badge>
              )}
              <IconButton
                aria-label={isEditing ? 'Save' : 'Edit'}
                icon={isEditing ? <CheckIcon /> : <EditIcon />}
                colorScheme="blue"
                onClick={() => {
                  if (isEditing) handleSave();
                  else setIsEditing(true);
                }}
              />
              {isEditing && (
                <IconButton aria-label="Cancel" icon={<CloseIcon />} onClick={() => setIsEditing(false)} />
              )}
            </HStack>
          </HStack>

          <Grid templateColumns={{ base: '1fr', md: '320px 1fr' }} gap={6} mt={6}>
            <VStack spacing={4} align="stretch">
              <Box textAlign="center">
                <Avatar size="xl" src={avatarUrl} name={name} mb={3} />
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
                <Button size="sm" leftIcon={<AttachmentIcon />} onClick={handleUploadClick} mt={2} colorScheme="blue">
                  Upload Avatar
                </Button>
              </Box>

              <Box>
                <Text fontSize="sm" color="gray.500">
                  Role
                </Text>
                <Text fontWeight="semibold">{(user && user.role) || 'student'}</Text>
              </Box>
            </VStack>

            <VStack align="stretch" spacing={4}>
              <Box>
                <Text fontSize="sm" color="gray.500">
                  Name
                </Text>
                {loading ? (
                  <Skeleton height="40px" />
                ) : (
                  <Input value={name} onChange={(e) => setName(e.target.value)} isDisabled={!isEditing} />
                )}
              </Box>

              <Box>
                <Text fontSize="sm" color="gray.500">
                  Email
                </Text>
                {loading ? <Skeleton height="40px" /> : <Input value={user?.email || ''} isReadOnly />}
              </Box>

              <Box>
                <Text fontSize="sm" color="gray.500">
                  Bio
                </Text>
                {loading ? (
                  <Skeleton height="80px" />
                ) : (
                  <Textarea value={bio} onChange={(e) => setBio(e.target.value)} isDisabled={!isEditing} />
                )}
              </Box>

              <Box>
                <Text fontSize="sm" color="gray.500" mb={2}>
                  Interests
                </Text>
                {loading ? (
                  <Skeleton height="40px" />
                ) : (
                  <CheckboxGroup value={interests} onChange={(v: Array<string | number>) => setInterests(Array.isArray(v) ? v.map(String) : [String(v)])}>
                    <Stack direction={{ base: 'column', md: 'row' }} spacing={3}>
                      {INTEREST_OPTIONS.map((opt) => (
                        <Checkbox key={opt} value={opt} isDisabled={!isEditing}>
                          {opt}
                        </Checkbox>
                      ))}
                    </Stack>
                  </CheckboxGroup>
                )}
              </Box>

              <HStack justifyContent="flex-end">
                {isEditing && (
                  <Button colorScheme="blue" onClick={handleSave} leftIcon={<CheckIcon />}>
                    Save
                  </Button>
                )}
              </HStack>
            </VStack>
          </Grid>
        </Box>

        <Box bg={cardBg} boxShadow={cardShadow} borderRadius="lg" p={6}>
          <Heading size="md" mb={4}>
            My Performance
          </Heading>

          {
            (() => {
              if (loading) return <Skeleton height="200px" />;
              if (submissions.length === 0) return <Text>No quiz attempts yet.</Text>;
              return (
                <Box height={{ base: '260px', md: '320px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={submissions} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="score" stroke="#3182ce" strokeWidth={3} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              );
            })()
          }
        </Box>
      </Stack>
    </Box>
  );
};

export default Profile;
