const supabase = require('../config/supabase');

function getHealth(req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'SkillQuest API',
    tagline: 'Play. Think. Learn. Grow.',
    supabaseConfigured: Boolean(supabase),
    timestamp: new Date().toISOString(),
  });
}

module.exports = { getHealth };