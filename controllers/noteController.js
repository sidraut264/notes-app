const Note = require('../models/Notes');

const showNotes = async (req, res) => {
  if (!req.session.userId) return res.redirect('/login');

  const notes = await Note.find({ ownerId: req.session.userId }).sort({ createdAt: -1 });
  res.render('notes/index', { notes });
};

const showCreateForm = (req, res) => {
  res.render('notes/new');
};

const createNote = async (req, res) => {
  const { title, content } = req.body;
  await Note.create({
    title,
    content,
    ownerId: req.session.userId,
  });
  res.redirect('/notes');
};

const showEditForm_old = async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note || note.ownerId !== req.session.userId) return res.redirect('/notes');
  res.render('notes/edit', { note });
};

const showEditForm = async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note || String(note.ownerId) !== String(req.session.userId)) {
    return res.redirect('/notes');
  }

  res.render('notes/edit', { note });
};

const updateNote = async (req, res) => {
  const { title, content } = req.body;
  await Note.findOneAndUpdate(
    { _id: req.params.id, ownerId: req.session.userId },
    { title, content }
  );
  res.redirect('/notes');
};

const deleteNote = async (req, res) => {
  await Note.findOneAndDelete({ _id: req.params.id, ownerId: req.session.userId });
  res.redirect('/notes');
};

module.exports = {
  showNotes,
  showCreateForm,
  createNote,
  showEditForm,
  updateNote,
  deleteNote,
};
