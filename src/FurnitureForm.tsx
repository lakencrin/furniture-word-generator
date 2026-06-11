import React, { useEffect, useState } from 'react';
import { Container, TextField, Button, Stack, Box, Typography } from '@mui/material';
import { generateDocument } from './utils/WordGenerator';
import { downloadFile } from './utils/DownloadFile';
import { FurnitureInputFormData } from './interfaces/FurnitureFormData';
import calculateFurnitureData from './utils/CalculateFurnitureData';
import { rangeArray } from './utils/helpers';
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
    updateSectionsData(formData.partitionCount + 1)
  }, [formData])

  useEffect(() => updateSectionsData(formData.partitionCount + 1), [])

  const [isGenerating, setIsGenerating] = useState<boolean>(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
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

  const updateSectionsData = (sectionCount: number) => {
    if (sectionCount > sectionsData.length) {
      const newData =[
        ...rangeArray(sectionCount - sectionsData.length).map(_ => defaultSectionFormData)
      ]
      console.log(newData.length)
      setSectionsData([
        ...sectionsData,
        ...newData]
      )
    }
    else {
      setSectionsData(sectionsData.slice(0, sectionCount))
    }
  }

  const handleSectionUpdate = (key: string, value: string, index: number) => {
    console.log(key, value, index)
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
            <SectionForm formData={data} sectionIndex={index + 1} onChange={handleSectionUpdate} />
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