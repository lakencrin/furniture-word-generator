import React, { useState } from 'react';
import { Container, TextField, Button, Stack, Box, Typography } from '@mui/material';
import { generateDocument } from './utils/WordGenerator';
import { downloadFile } from './utils/DownloadFile';
import { FurnitureInputFormData } from './interfaces/FurnitureFormData';
import calculateFurnitureData from './utils/CalculateFurnitureData';

const FurnitureForm: React.FC = () => {
  const [formData, setFormData] = useState<FurnitureInputFormData>({
    width: 1000,
    height: 500,
    depth: 500,
    shelfCount: 0,
    partitionCount: 2,
    boxCount: 0
  });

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

  return (
    <Container maxWidth="sm">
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
          <Button type="submit" variant="contained" size="large">
            { isGenerating ? 'Генерация...' : 'Скачать DOCX' }
          </Button>
        </Stack>
      </Box>
    </Container>
  );
};

export default FurnitureForm;