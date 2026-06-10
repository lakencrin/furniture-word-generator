export function downloadFile(content: Uint8Array) {
    const blob = new Blob([content as unknown as BlobPart], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    
    // Создаем URL для Blob
    const url = URL.createObjectURL(blob);
    
    // Создаем временную ссылку
    const link = document.createElement('a');
    link.href = url;
    link.download = 'file.docx';
    
    // Программно кликаем и удаляем
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Освобождаем память
    URL.revokeObjectURL(url);
}