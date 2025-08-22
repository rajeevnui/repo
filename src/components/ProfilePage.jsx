import React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Grid2 as Grid,
  MenuItem,
  TextField,
  Chip,
  Stack,
  Divider,
  Typography,
  Paper,
  Box
} from '@mui/material'
import { School, Person, AdminPanelSettings, FamilyRestroom } from '@mui/icons-material'
import mockData from '../mockData.js'
import InfoSection from './InfoSection.jsx'

const roleIconMap = {
  student: <School />,
  parent: <FamilyRestroom />,
  teacher: <Person />,
  admin: <AdminPanelSettings />
}

export default function ProfilePage() {
  const [role, setRole] = React.useState('student')

  const data = mockData[role]

  return (
    <Box>
      <Grid container spacing={3} alignItems="stretch">
        
        {/* Left Card */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }} sx={{ display: 'flex' }}>
          <Card
            elevation={3}
            sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}
          >
            <CardHeader
              avatar={<Avatar alt={data.name} src={data.photo} sx={{ width: 64, height: 64 }} />}
              title={data.name}
              subheader={data.title || data.grade || data.position || '—'}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              <Stack spacing={2}>
                <TextField
                  size="small"
                  select
                  label="Role"
                  value={role}
                  inputProps={{ 'aria-label': 'role-selector' }}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="parent">Parent</MenuItem>
                  <MenuItem value="teacher">Teacher</MenuItem>
                  <MenuItem value="admin">School Admin</MenuItem>
                </TextField>

                <Divider />

                <Typography variant="subtitle2" color="text.secondary">Contact</Typography>
                <Stack spacing={1}>
                  <Typography variant="body2"><b>Email:</b> {data.contact.email}</Typography>
                  <Typography variant="body2"><b>Phone:</b> {data.contact.phone}</Typography>
                  <Typography variant="body2"><b>Address:</b> {data.contact.address}</Typography>
                </Stack>

                {data.tags?.length ? (
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" aria-label="tags">
                    {data.tags.map((t) => <Chip key={t} label={t} />)}
                  </Stack>
                ) : null}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Card */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }} sx={{ display: 'flex' }}>
          <Card
            elevation={3}
            sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}
          >
            <CardHeader
              avatar={<Avatar>{roleIconMap[role]}</Avatar>}
              title={data.sectionTitle}
              subheader={data.sectionSubtitle}
            />
            <CardContent sx={{ flexGrow: 1 }}>
              {data.sections.map((section) => (
                <InfoSection key={section.title} title={section.title} items={section.items} />
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
