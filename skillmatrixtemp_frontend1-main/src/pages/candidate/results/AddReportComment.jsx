import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, IconButton } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { IoClose } from 'react-icons/io5';

const AddReportComment = ({ open, onClose, currentComment, setCurrentComment, handleCommentSubmit }) => {
  const { t } = useTranslation();

  return (
    <Dialog fullWidth maxWidth="sm" open={open}>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {t('report.comment')}

        <IconButton onClick={onClose} color="primary">
          <IoClose />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label={t('report.addComment')}
          type="text"
          fullWidth
          variant="outlined"
          value={currentComment}
          onChange={(e) => setCurrentComment(e.target.value)}
          multiline
          rows={4}
        />
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={handleCommentSubmit}>
          {t('common.save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddReportComment;
