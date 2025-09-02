import React, { useState } from 'react';
import { Box, Button, Card, CardContent, Typography, Stack, IconButton } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AppImages } from '../../../constants/imageConstants';
import { useTranslation } from 'react-i18next';
import { MdClear } from 'react-icons/md';
import { useAlert } from '../../../hooks/useContextStore';

const UploadImage = ({ onFileChange }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const { t } = useTranslation();
  const { showAlert } = useAlert();

  const onDrop = (acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      showAlert({
        message: t('profile.supportedFile'),
        status: 'error',
      });
      return;
    }
    if (acceptedFiles.length > 0) {
      setSelectedImage(acceptedFiles[0]);
      onFileChange(acceptedFiles[0]); // Call parent handler
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
    },
  });
  const handleDelete = () => {
    setSelectedImage(null);
  };
  return (
    <Card
      sx={{ width: '100%', minHeight: 250, borderStyle: 'dashed', borderRadius: 2 }}
      {...getRootProps()}
      variant="outlined">
      <CardContent sx={{ p: 4, height: '100%' }}>
        <input {...getInputProps()} />
        <Stack direction={'column'} spacing={2} alignItems={'center'} height={'100%'} mb={1}>
          <DotLottieReact
            style={{ height: 150, width: '100%', objectFit: 'contain' }}
            src={AppImages.uploadPhotosLottie}
            loop={true}
            autoplay
          />
          <Box>
            <Typography variant="subtitle2" sx={{ fontSize: 13 }} align="center">
              {t('profile.supportedFormats')} .jpeg, .png
            </Typography>
          </Box>
          <Typography variant="subtitle2">{t('profile.or')}</Typography>
          <Button
            variant="outlined"
            size="small"
            component="label"
            sx={{ borderColor: 'lightgray !important', color: 'text.secondary' }}>
            {t('profile.chooseFile')}
          </Button>
        </Stack>

        {selectedImage && (
          <>
            <Typography variant="h6" mb={2}>
              {t('profile.preview')}
            </Typography>
            <Card variant="outlined" sx={{ borderStyle: 'dashed', position: 'relative', overflow: 'visible' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Box
                  component="img"
                  src={URL.createObjectURL(selectedImage)}
                  alt={`Image`}
                  sx={{ width: '100%', height: 100, objectFit: 'contain' }}
                />
                <Typography
                  variant="subtitle2"
                  sx={{ width: '100%', textWrap: 'nowrap', textOverflow: 'clip', overflow: 'hidden' }}>
                  {selectedImage.name}
                </Typography>
                <Typography variant="caption">{(selectedImage.size / 1024).toFixed(0)} KB</Typography>
              </CardContent>
              <IconButton
                onClick={() => handleDelete()}
                size="small"
                color="error"
                sx={{ position: 'absolute', top: -10, right: -10, backgroundColor: 'background.default' }}>
                <MdClear />
              </IconButton>
            </Card>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default UploadImage;
