// Template-based caption generation engine for LinkedIn posts
// Generates role-specific, phase-based content without external AI APIs

const roleKeywords = {
  'data analyst': ['SQL', 'Python', 'Tableau', 'Excel', 'data visualization', 'analytics', 'dashboards', 'insights'],
  'product manager': ['roadmap', 'stakeholders', 'user research', 'PRD', 'agile', 'metrics', 'strategy', 'prioritization'],
  'software engineer': ['coding', 'algorithms', 'system design', 'APIs', 'debugging', 'architecture', 'clean code', 'CI/CD'],
  'ui/ux designer': ['wireframes', 'prototyping', 'Figma', 'user research', 'design systems', 'accessibility', 'usability', 'interaction design'],
  'digital marketer': ['SEO', 'content strategy', 'analytics', 'campaigns', 'social media', 'conversion', 'branding', 'engagement'],
  'business analyst': ['requirements', 'stakeholders', 'process mapping', 'BPMN', 'data modeling', 'documentation', 'agile', 'KPIs'],
  'devops engineer': ['CI/CD', 'Docker', 'Kubernetes', 'AWS', 'automation', 'monitoring', 'infrastructure', 'deployment'],
  'machine learning engineer': ['ML models', 'TensorFlow', 'PyTorch', 'deep learning', 'NLP', 'feature engineering', 'model deployment', 'data pipelines'],
  default: ['skills', 'growth', 'learning', 'networking', 'career', 'industry', 'professional development', 'leadership'],
};

const postTypes = ['Story', 'Tip', 'Poll', 'Achievement'];
const bestTimes = ['8:00 AM', '9:00 AM', '10:00 AM', '12:00 PM', '5:00 PM', '6:00 PM'];

function getKeywords(role) {
  const key = role.toLowerCase();
  for (const [k, v] of Object.entries(roleKeywords)) {
    if (key.includes(k) || k.includes(key)) return v;
  }
  return roleKeywords.default;
}

function getHashtags(role, topic) {
  const keywords = getKeywords(role);
  const base = [`#${role.replace(/\s+/g, '')}`, '#LinkedIn', '#CareerGrowth'];
  const roleSpecific = keywords.slice(0, 3).map(k => `#${k.replace(/\s+/g, '')}`);
  return [...base, ...roleSpecific];
}

// Phase-based topic templates
const phaseTopics = {
  1: [ // Days 1-7: Personal story & introduction
    { topic: 'Introduce yourself and share why you chose {role}', type: 'Story' },
    { topic: 'Share your career journey so far', type: 'Story' },
    { topic: 'Talk about a challenge you overcame in your learning path', type: 'Story' },
    { topic: 'Share what excites you most about {role}', type: 'Story' },
    { topic: 'Post about a mentor or inspiration in your field', type: 'Story' },
    { topic: 'Share your daily routine as an aspiring {role}', type: 'Tip' },
    { topic: 'Reflect on a mistake that taught you something valuable', type: 'Story' },
  ],
  2: [ // Days 8-14: Skill showcase & learning
    { topic: 'Share a skill you recently learned for {role}', type: 'Achievement' },
    { topic: 'Post a tip about a tool every {role} should know', type: 'Tip' },
    { topic: 'Create a poll: What skill is most important for {role}?', type: 'Poll' },
    { topic: 'Share a free resource that helped you learn', type: 'Tip' },
    { topic: 'Break down a complex concept in simple terms', type: 'Tip' },
    { topic: 'Share your learning roadmap for becoming a {role}', type: 'Tip' },
    { topic: 'Post about a certification or course you completed', type: 'Achievement' },
  ],
  3: [ // Days 15-21: Project & achievement
    { topic: 'Share a project you worked on recently', type: 'Achievement' },
    { topic: 'Walk through your problem-solving process on a project', type: 'Story' },
    { topic: 'Share the results and impact of your work', type: 'Achievement' },
    { topic: 'Post a before/after of your skills growth', type: 'Achievement' },
    { topic: 'Share a collaboration experience and what you learned', type: 'Story' },
    { topic: 'Create a poll: What project type interests you most?', type: 'Poll' },
    { topic: 'Celebrate a small win from this week', type: 'Achievement' },
  ],
  4: [ // Days 22-30: Industry insight & tips
    { topic: 'Share an industry trend every {role} should know', type: 'Tip' },
    { topic: 'Post your hot take on a trending topic in your field', type: 'Story' },
    { topic: 'Share 5 tips for someone starting as a {role}', type: 'Tip' },
    { topic: 'Create a poll about an industry debate', type: 'Poll' },
    { topic: 'Share a book or podcast recommendation for {role}', type: 'Tip' },
    { topic: 'Post about the future of {role} in the next 5 years', type: 'Tip' },
    { topic: 'Write about what you have learned in the past 30 days', type: 'Story' },
    { topic: 'Share your goals for the next month', type: 'Story' },
    { topic: 'Thank your network and share key takeaways', type: 'Story' },
  ],
};

// Caption templates per phase
const captionTemplates = {
  1: [
    `🌟 Let me introduce myself!\n\nI'm on a journey to become a {role}, and I couldn't be more excited about it.\n\n{topic_detail}\n\nWhat drives me is the opportunity to {keyword1} and {keyword2} to solve real-world problems.\n\nI'd love to connect with fellow aspiring professionals and learn from your experiences!\n\n{hashtags}`,
    `💡 My journey into {role} started with curiosity.\n\nHere's something I've learned along the way:\n\n{topic_detail}\n\nEvery day, I'm getting better at {keyword1} and discovering new ways to apply {keyword2}.\n\nWhat's your story? I'd love to hear it in the comments! 👇\n\n{hashtags}`,
    `🚀 Big things start small.\n\nWhen I first decided to pursue {role}, I had no idea where to begin. But here I am, learning {keyword1}, practicing {keyword2}, and growing every single day.\n\n{topic_detail}\n\nRemember: Every expert was once a beginner.\n\n{hashtags}`,
  ],
  2: [
    `📚 Skill of the week: {keyword1}\n\nAs an aspiring {role}, mastering {keyword1} has been a game-changer for me.\n\n{topic_detail}\n\nHere's what I recommend for anyone looking to level up:\n→ Start with the fundamentals\n→ Practice with real projects\n→ Share what you learn\n\n{hashtags}`,
    `🔧 Tools matter, but skills matter more.\n\nAs a {role}, I've been diving deep into {keyword1} and {keyword2}.\n\n{topic_detail}\n\nThe best way to learn? Build something with it.\n\nWhat tools are you learning right now? 👇\n\n{hashtags}`,
    `💪 Learning update!\n\nThis week I focused on {keyword1} — an essential skill for any {role}.\n\n{topic_detail}\n\nPro tip: Consistency beats intensity. 15 minutes daily > 3 hours once a week.\n\n{hashtags}`,
  ],
  3: [
    `🏆 Project spotlight!\n\nI recently worked on a project using {keyword1} and {keyword2}.\n\n{topic_detail}\n\nKey takeaways:\n✅ Planning saves time\n✅ Start imperfect, iterate fast\n✅ Document everything\n\nAs a {role}, every project is a stepping stone.\n\n{hashtags}`,
    `🎯 From idea to execution.\n\nHere's a project I'm proud of as an aspiring {role}:\n\n{topic_detail}\n\nThe skills I applied: {keyword1}, {keyword2}, and lots of problem-solving.\n\nWhat project are you currently working on?\n\n{hashtags}`,
    `✨ Small wins deserve celebration!\n\nThis week as an aspiring {role}, I achieved something meaningful:\n\n{topic_detail}\n\nUsing {keyword1} and {keyword2} made this possible.\n\nNever underestimate the power of showing up every day. 🔥\n\n{hashtags}`,
  ],
  4: [
    `🔮 The future of {role} is exciting!\n\nHere's a trend I've been watching closely:\n\n{topic_detail}\n\nSkills like {keyword1} and {keyword2} will be more important than ever.\n\nWhat trends are you keeping an eye on? 👇\n\n{hashtags}`,
    `📌 5 tips for aspiring {role} professionals:\n\n1️⃣ Master {keyword1} — it's foundational\n2️⃣ Build projects, not just knowledge\n3️⃣ Network with people in the industry\n4️⃣ Stay updated with {keyword2}\n5️⃣ Share your journey publicly\n\n{topic_detail}\n\n{hashtags}`,
    `📖 Reflection time.\n\nLooking back at my journey toward becoming a {role}:\n\n{topic_detail}\n\nGrateful for: the community, the resources, and the growth.\n\nOnward and upward! 🚀\n\n{hashtags}`,
  ],
};

function generateCaption(role, phase, topicText) {
  const keywords = getKeywords(role);
  const templates = captionTemplates[phase] || captionTemplates[1];
  const template = templates[Math.floor(Math.random() * templates.length)];
  const hashtags = getHashtags(role, topicText).join(' ');

  return template
    .replace(/\{role\}/g, role)
    .replace(/\{keyword1\}/g, keywords[Math.floor(Math.random() * 4)])
    .replace(/\{keyword2\}/g, keywords[4 + Math.floor(Math.random() * 4)])
    .replace(/\{topic_detail\}/g, topicText)
    .replace(/\{hashtags\}/g, hashtags);
}

function generatePlan(role, timeline) {
  const days = [];
  const totalDays = timeline;

  for (let day = 1; day <= totalDays; day++) {
    const cycleDay = ((day - 1) % 30) + 1;
    let phase;
    if (cycleDay <= 7) phase = 1;
    else if (cycleDay <= 14) phase = 2;
    else if (cycleDay <= 21) phase = 3;
    else phase = 4;

    const topics = phaseTopics[phase];
    const topicIndex = (day - 1) % topics.length;
    const topicObj = topics[topicIndex];
    const topicText = topicObj.topic.replace(/\{role\}/g, role);
    const caption = generateCaption(role, phase, topicText);
    const hashtags = getHashtags(role, topicText);
    const bestTime = bestTimes[day % bestTimes.length];

    days.push({
      dayNumber: day,
      topic: topicText,
      postType: topicObj.type,
      caption,
      hashtags,
      bestTimeToPost: bestTime,
      isDone: false,
      doneAt: null,
    });
  }

  return days;
}

function regenerateSingleCaption(role, dayNumber, topic) {
  const cycleDay = ((dayNumber - 1) % 30) + 1;
  let phase;
  if (cycleDay <= 7) phase = 1;
  else if (cycleDay <= 14) phase = 2;
  else if (cycleDay <= 21) phase = 3;
  else phase = 4;

  return generateCaption(role, phase, topic);
}

module.exports = { generatePlan, regenerateSingleCaption, getKeywords };
