import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Grid, Typography } from '@mui/material';
import React, { Component } from 'react';
import { AppImages } from '../../constants/imageConstants';
import { withTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

class AppError extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      open: false,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  handleViewDetails = () => {
    this.setState({ open: true });
  };

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { t } = this.props;
    if (this.state.hasError) {
      return (
        <>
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
              <img src={AppImages.ErrorPage} style={{ width: '100%', maxWidth: 400 }} alt="App Logo" />
              <Typography variant="h6" mt={5} textAlign="center" gutterBottom>
                {t('common.dataError')}
              </Typography>

              <Typography variant="subtitle2" textAlign="center" gutterBottom>
                {t('errorPages.bugFixDescription1')}
              </Typography>
              <Dialog open={this.state.open} maxWidth={'xs'}>
                <DialogTitle>
                  <Typography gutterBottom variant="subtitle1">
                    {t('errorPages.appErrorMessage')}
                  </Typography>
                  <Divider />
                </DialogTitle>
                <DialogContent>
                  <Typography variant="subtitle2" textAlign={'justify'}>
                    {t('errorPages.bugFixDescription1')}
                  </Typography>
                  <Typography mt={3} variant="subtitle1" color="error">
                    {this.state.error?.toString()}
                  </Typography>
                </DialogContent>
                <DialogActions sx={{ justifyContent: 'end' }}>
                  <Button onClick={this.handleClose} size="small" variant="contained">
                    {t('common.close')}
                  </Button>
                </DialogActions>
              </Dialog>
              <Button sx={{ mt: 5 }} variant="contained" onClick={() => (window.location.href = '/')}>
                {t('buttons.BackHome')}
              </Button>
            </Box>
            <Box sx={{ width: '100%', bottom: 0, textAlign: 'center' }}>
              <Typography
                variant="subtitle1"
                component={'span'}
                sx={{ cursor: 'pointer', color: 'error.main', px: 1 }}
                onClick={() => this.handleViewDetails()}>
                view more details
              </Typography>
              <Typography variant="subtitle1" component={'span'}>
                or visit our
              </Typography>
              <Link to={'/'}> home page</Link>
            </Box>
          </Grid>
        </>
      );
    }

    return this.props.children;
  }
}

export default withTranslation()(AppError);
