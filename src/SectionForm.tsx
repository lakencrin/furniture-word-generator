import { useState } from 'react'
import { SectionFormData } from './interfaces/SectionFormData'
import { Container, Box, Typography, Stack, TextField } from '@mui/material'

interface SectionFormProps {
    formData: SectionFormData,
    sectionIndex: number,
    onChange: (key: string, value: string, index: number) => void,
}

function SectionForm({ formData, sectionIndex, onChange }: SectionFormProps) {
    const [data, setData] = useState<SectionFormData>(formData)

    return (
        <Container sx={{ ml: 0 }}>
            <Box sx={{ mt: 4 }}>
                <Typography>{ `Секция ${sectionIndex}` }</Typography>
                <Stack spacing={2}>
                    <TextField
                      label="Количество штанг"
                      name="barCount"
                      type="number"
                      value={formData.barCount}
                    //   onChange={(e: any) => { onChange('barCount', e.target.value, sectionIndex) }}
                      onChange={(e: any) => {
                        setData({
                            ...data,
                            barCount: e.target.value
                        })
                        console.log(e.target.value)
                      }}
                      fullWidth
                      required
                    />
                    <TextField
                      label="Количество ящиков"
                      name="boxCount"
                      type="number"
                      value={formData.boxCount}
                      onChange={(e: any) => { onChange('boxCount', e.target.value, sectionIndex) }}
                      fullWidth
                      required
                    />
                    <TextField
                      label="Количество полок"
                      name="shelfCount"
                      type="number"
                      value={formData.shelfCount}
                      onChange={(e: any) => { onChange('shelfCount', e.target.value, sectionIndex) }}
                      fullWidth
                      required
                    />
                </Stack>
            </Box>
        </Container>
    )
}

export default SectionForm