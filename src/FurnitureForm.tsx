import React, { useEffect, useState } from 'react';
import { Container, TextField, Button, Stack, Box, Typography } from '@mui/material';
import { generateDocument } from './utils/WordGenerator';
import { downloadFile } from './utils/DownloadFile';
import { FurnitureInputFormData } from './interfaces/FurnitureFormData';
import calculateFurnitureData from './utils/CalculateFurnitureData';
import SectionForm from './SectionForm';
import { defaultSectionFormData, SectionFormData } from './interfaces/SectionFormData';

const FurnitureForm: React.FC = () => {
  const [formData, setFormData] = useState<FurnitureInputFormData>({
    width: 1000,
    height: 500,
    depth: 500,
    shelfCount: 0,
    partitionCount: 2,
    boxCount: 0
  });
  const [sectionsData, setSectionsData] = useState<SectionFormData[]>([])

  useEffect(() => {
    const getNewSectionData = (previous: SectionFormData[], sectionCount: number) => {
      if (sectionCount > previous.length) {
        const newData = Array.from({ length: sectionCount - previous.length }).map(_ => defaultSectionFormData)
        
        return [
          ...previous,
          ...newData
        ]
      }
      else {
        return previous.slice(0, sectionCount)
      }
    }

    setSectionsData((previous) => getNewSectionData(previous, formData.partitionCount + 1))
  }, [formData])

  const [isGenerating, setIsGenerating] = useState<boolean>(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((previous) => {
      return {
        ...previous,
        [e.target.name]: Number(e.target.value),
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Данные:', formData);

    setIsGenerating(true)

    const furnitureData = calculateFurnitureData(formData)
    const docxData = await generateDocument(furnitureData)
    downloadFile(docxData)

    setIsGenerating(false)
  };

  const handleSectionUpdate = (key: string, value: string, index: number) => {
    const originalIndex = index - 1
    setSectionsData((previous) => 
      previous.map((prevSection, prevIndex) => {
        if (prevIndex === originalIndex) {
          return {
            ...prevSection,
            [key]: Number(value)
          }
        }
      
        return prevSection
      })
    )
  }

  return (
    <Container sx={{ ml: 0 }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
        <Typography variant="h5" color="text.secondary" align="center" sx={{ mb: 4 }}>
          Введите габаритные размеры изделия
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 4 }}>
          Материал - ЛДСП
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Ширина"
            name="width"
            type="number"
            value={formData.width}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Высота"
            name="height"
            type="number"
            value={formData.height}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Длина"
            name="length"
            type="number"
            value={formData.depth}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Кол-во полок"
            name="shelfCount"
            type="number"
            value={formData.shelfCount}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Кол-во перегородок"
            name="partitionCount"
            type="number"
            value={formData.partitionCount}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            label="Кол-во ящиков"
            name="boxCount"
            type="number"
            value={formData.boxCount}
            onChange={handleChange}
            fullWidth
            required
          />
        </Stack>
        { 
          sectionsData.map((data, index) => 
            <SectionForm key={index + 1} formData={data} sectionIndex={index + 1} onChange={handleSectionUpdate} />
          ) 
        }
      </Box>
      <Button variant="contained" onClick={handleSubmit} size="large">
        { isGenerating ? 'Генерация...' : 'Скачать DOCX' }
      </Button>
    </Container>
  );
};

export default FurnitureForm;