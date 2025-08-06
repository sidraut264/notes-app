const express = require('express');
const router = express.Router();
const {
  showNotes,
  showCreateForm,
  createNote,
  showEditForm,
  updateNote,
  deleteNote,
} = require('../controllers/noteController');

router.get('/notes', showNotes);
router.get('/notes/new', showCreateForm);
router.post('/notes', createNote);
router.get('/notes/:id/edit', showEditForm);
router.post('/notes/:id', updateNote);
router.post('/notes/:id/delete', deleteNote);

module.exports = router;
