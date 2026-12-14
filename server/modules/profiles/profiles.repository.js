function createProfilesRepository({ getDb }) {
  async function getProfilesCollection() {
    const db = await getDb();
    return db.collection('profiles');
  }

  async function findProfiles() {
    const profiles = await getProfilesCollection();
    return profiles.find({}).toArray();
  }

  async function findProfileByUsername(username) {
    const profiles = await getProfilesCollection();
    return profiles.findOne({ username });
  }

  return {
    findProfileByUsername,
    findProfiles,
  };
}

module.exports = createProfilesRepository;
