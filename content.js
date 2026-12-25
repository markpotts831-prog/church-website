// All the changeable content for the preview lives here.

// Repeats every week. 0 = Sunday, 4 = Thursday.
const WEEKLY = {
  0: { title: 'Sunday worship', time: 'Breakfast 8:30 am, Sunday School 9:30 am, worship 10:45 am' },
  4: { title: 'Bible study in Romans', time: '6:00 pm on Zoom', note: 'Email pastor@fbcbula.org for the link.' }
};

// Changes to one particular week.
const WEEKLY_CHANGES = {
  '2026-12-27': { note: 'We will sing the hymns of Philip Bliss in remembrance of the 150th anniversary of the Ashtabula train disaster.' },
  '2026-12-31': { note: 'To be confirmed. Email pastor@fbcbula.org before joining.' },
  '2027-01-10': { note: 'Installation of officers.' },
  '2027-01-17': { note: 'Blanket Sunday.' }
};

const SPECIAL_EVENTS = [
  { date: '2026-12-25', title: 'Merry Christmas', time: 'Our Savior is born' },
  { date: '2026-12-29', title: 'Ashtabula train disaster, 150 years', time: '4:00 to 5:00 pm', note: 'Dr. Thomas and Louise Raffa Community Education Room, Ashtabula Regional Medical Center.' }
];

const PROGRAMS = [
  { id: 'nursery', group: 'Children and youth', name: 'Nursery', when: 'Sundays, 9:30 am. Infant to 3 years', about: "Bible stories for toddlers, in a Sunday School experience they'll enjoy." },
  { id: 'prek', group: 'Children and youth', featured: true, name: 'Pre-K to 2nd grade', when: 'Sundays, 9:30 am', about: "Helping kids see God's truth all around them and discover how it connects to their lives." },
  { id: 'grades35', group: 'Children and youth', name: 'Grades 3 to 5', when: 'Sundays, 9:30 am', about: 'Challenging preteens to live out their faith in everyday life.' },
  { id: 'youth', group: 'Children and youth', name: 'Middle and high school', when: 'Sundays, 9:30 am. Grades 6 to 12', about: "Transforming hearts and minds with the never changing truth in God's Word." },
  { id: 'zion', group: 'Adults', featured: true, name: 'Zion', when: 'Sundays, 9:30 am. Ages 18 and up', about: '"A refuge where the Lord protects His people." We study the Bible and apply Christianity to everyday life.' },
  { id: 'biblestudy', group: 'Adults', featured: true, name: 'Thursday night Bible study', when: 'Thursdays, 6:00 pm', about: 'Currently studying Romans on Zoom. Register and we will send you the link.' },
  { id: 'abw', group: 'Adults', name: 'American Baptist Women', when: 'Contact us for meeting times', about: "Building God's Community: creating spaces of belonging and healing, and nurturing each other in love and truth." }
];

const NEWS = [
  { title: 'December Care & Share', body: 'We are collecting hats, gloves and scarves this month. Bring yours to church.' },
  { title: 'Remembering the Ashtabula train disaster', body: "On December 29, 1876, a bridge over the Ashtabula River collapsed beneath a passenger train. The tragedy led to the creation of the hospital that is now Ashtabula Regional Medical Center. The hospital's audio-history kiosk will be rededicated on Tuesday, December 29, from 4 to 5 pm. Organizers plan speakers, including Len Brown, who worked on a documentary about the disaster." }
];

const SERMONS = [
  { date: '2026-12-20', video: 'q_4hu9vdBuE', title: 'The Christmas Light Show', detail: "Children's Sunday" },
  { date: '2026-12-13', video: '3WH56ntF3o0', title: 'Because He Came, We Can Have Joy' },
  { date: '2026-12-06', video: 'PzCpOdS-wHg', title: 'Because He Came, We Can Have Peace' },
  { date: '2026-11-29', video: 'P0QhAFwt6SI', title: 'Walk Like Jesus' },
  { date: '2026-11-22', video: '5kXonA3pqQU', title: 'Like Jesus: One Lord, One Faith, One Family' },
  { date: '2026-11-15', video: 'FmanEyPpwuY', title: 'Forgive Like Jesus' },
  { date: '2026-11-08', video: 'RoSYLAI4TrA', title: 'Serve Like Jesus' },
  { date: '2026-11-01', video: 'CjpPtq2qvW4', title: 'Trust Like Jesus' },
  { date: '2026-10-25', video: 'lRbYUa_Uol4', title: 'Love Like Jesus' },
  { date: '2026-10-18', video: 'c91XP8GwBWc', title: 'You Must Be Washed', detail: 'Guest speaker: Don Jacobson' },
  { date: '2026-10-11', video: 'fNPPZizdtTU', title: 'A Heart Like Jesus, part one' },
  { date: '2026-10-11', video: 'mto0AkXIL_o', title: 'A Heart Like Jesus, part two' },
  { date: '2026-10-04', video: '7ihO5BBw6aQ', title: 'Walking in the Spirit, Living in the Spirit' },
  { date: '2026-09-27', video: 'OT4Nyex69Zc', title: 'Is He Who We Think He Is?', detail: 'Guest speaker: Johnathan Morton' },
  { date: '2026-09-20', video: '1rhh_pUEark', title: 'Gifts of the Spirit, part 5: Your Place in the Body' },
  { date: '2026-09-13', video: 'EKA0rJgsl6w', title: 'Gifts of the Spirit, part 4: Built to Serve' },
  { date: '2026-09-06', video: 'pd-hGvEOPGk', title: 'Gifts of the Spirit, part 3: Gifts That Help Us See Clearly' },
  { date: '2026-08-23', video: 'ioDHDSEFmuA', title: 'Youth Sunday' },
  { date: '2026-08-16', video: 'Uqp4GQFduBk', title: 'Gifts of the Spirit: Something for Everyone' },
  { date: '2026-08-09', video: 'QYsh6iijGdM', title: 'Faithfulness, Gentleness and Self-control' },
  { date: '2026-08-02', video: '301SLbuoLo0', title: 'Patience, Kindness and Goodness: Fruit that Changes Relationships' },
  { date: '2026-07-26', video: 'jhGEn8TeYZI', title: 'Living Proof. Fruit of the Spirit: Love, Joy, Peace' },
  { date: '2026-07-19', video: '_zBojgF-soE', title: 'Knowing the Holy Spirit, part 2: Spirit of the Living God' },
  { date: '2026-07-12', video: '-RrrGT20MTo', title: 'Knowing the Holy Spirit, part 1' },
  { date: '2026-07-05', video: 'mYQLWaYdLI4', title: 'A Nation Worth Leaving to Our Children' },
  { date: '2026-06-28', video: 'I8BOxTUPf10', title: 'Fear Not' },
  { date: '2026-06-28', video: 'AvJLZBpI-ZM', title: 'Betsy Ross Visits' },
  { date: '2026-06-14', video: 'KezxXsg9ChM', title: "A Christian's Highest Allegiance" },
  { date: '2026-06-07', video: 'bji5GuQEDIg', title: 'Sacrificial Love' },
  { date: '2026-05-31', video: 'o6kLXrmwJt0', title: 'Only One Way' },
  { date: '2026-05-24', video: 'oYSNe2o_8Rc', title: 'Freedom Remembered, Faith Renewed' },
  { date: '2026-05-17', video: 'QrI7aKH5pEQ', title: 'Lord, Teach Us to Pray' },
  { date: '2026-05-10', video: 'iyD6VwfWwQM', title: "A Mother's Love: A Reflection of God's Heart" },
  { date: '2026-05-03', video: 'gi6LWD3i4_k', title: 'Running on Empty, Filled at the Well' },
  { date: '2026-04-19', video: '3iIKkah1dv4', title: 'Living in the Word' },
  { date: '2026-04-12', video: 'PqrpvSo6u8I', title: 'What If?', detail: 'Janie Gildersleeve' },
  { date: '2026-04-05', video: 'ydY3ah1fvUY', title: 'The Greatest Comeback of All Time' },
  { date: '2026-03-29', video: 'zWd5J1cHiT4', title: 'Fan or Follower' },
  { date: '2026-03-15', video: 'G5TtzxWVfbc', title: 'Choose Wisely' },
  { date: '2026-03-08', video: 'oMNNbki52mM', title: 'A Better Prayer Life' },
  { date: '2026-03-01', video: 'k4iMWpMiUBI', title: 'Better Witnessing, part 3' },
  { date: '2026-02-25', video: 't1HU0c4VPCA', title: 'Lenten Lunch at Peoples Baptist', detail: 'Speaker: Rick Turner' },
  { date: '2026-02-22', video: '-riRyahCrDY', title: 'Better Witnessing: Sharing Jesus with Confidence, part 2', detail: 'Matthew 22:37-39; 28:19-20' },
  { date: '2026-02-15', video: 'U4AYOsxtPC4', title: 'Better Witnessing: Sharing Jesus with Confidence, part 1', detail: 'Romans 3:23; 6:23; 10:9-14; John 3:3; 14:6; 2 Corinthians 5:15; Revelation 3:20' },
  { date: '2026-02-08', video: 'fsbBvB36SoY', title: 'Better Choices, Better Attitude' },
  { date: '2026-02-08', video: '8_lSmTKPzec', title: 'Offertory', detail: 'Dean' },
  { date: '2026-02-01', video: 'yzkMI_TAXBk', title: 'Better Relationships' },
  { date: '2025-12-29', video: 'LjRwHGMZF9k', title: '200th Anniversary Hymn Sing' },
  { date: '2025-12-24', video: 'ZAlJUMZrSXs', title: 'Christmas Eve Message', detail: 'Luke 2:1-20' },
  { date: '2025-11-30', video: 'uMKPftuRd4Q', title: 'Keep Your Lamps Burning', detail: 'Matthew 25:1-13' },
  { date: '2025-11-23', video: 'nXRbS53KW7Y', title: 'Try Thankfulness (Quit Complaining)', detail: 'Psalm 100' },
  { date: '2025-11-16', video: 'h21EFBVL7PQ', title: 'Ready or Not, Here I Come', detail: 'Matthew 24:36-51' },
  { date: '2025-11-09', video: 'BBX8VwzVGTI', title: 'The Good Samaritan: Love Your Neighbor as Yourself', detail: 'Luke 10:25-37' },
  { date: '2025-11-02', video: 'xBGrEDZkEew', title: 'The Parable of the Vineyard Workers: Unfair Grace', detail: 'Matthew 20:1-16' },
  { date: '2025-10-26', video: 'cG3vbbIw8x8', title: 'Heart Condition', detail: 'Matthew 13:1-9, 18-23' },
  { date: '2025-10-19', video: 'vUHucY0QzGQ', title: "That's Not in the Bible", detail: '2 Timothy 3:16-17. Pastor Mark Potts' }
];
