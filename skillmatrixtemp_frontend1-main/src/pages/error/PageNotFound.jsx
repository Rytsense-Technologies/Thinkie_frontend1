import { AppImages } from '../../constants/imageConstants';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const PageNotFound = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const basePath = import.meta.env.VITE_BASE_PATH || '/';
  return (
    <Grid
      container
      spacing={0}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'background.default',
        minHeight: '100vh',
      }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}>
        <img src={AppImages.Error404} alt="Page Not Found" style={{ width: '100%', height: 'auto', maxWidth: 350 }} />
        <Typography variant="h6" mt={3} textAlign={'center'} gutterBottom>
          {t('errorPages.pageNotFoundTitle')}
        </Typography>
        <Typography variant="subtitle2" gutterBottom textAlign={'center'}>
          {t('errorPages.pageNotFoundDescription')}
        </Typography>
        <Button variant="contained" sx={{ mt: 5 }} onClick={() => navigate(basePath)}>
          {t('buttons.BackHome')}
        </Button>
      </Box>
    </Grid>
  );
};

export default PageNotFound;
