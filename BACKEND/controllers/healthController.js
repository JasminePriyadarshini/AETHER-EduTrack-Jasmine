// Controller: holds the logic for what the health endpoint should do
const getHealth = (req, res) => {
  res.json({
    success: true,
    message: 'EduTrack API is running!'
  })
}

module.exports = { getHealth }