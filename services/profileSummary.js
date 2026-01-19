function generateProfileSummary(profile) {
    const role = profile.preferences.role;

    const skills = profile.skills
        .map(skill => `${skill.name} (${skill.expertise})`)
        .join(", ");

    const experienceMap = {
        0: "0 to 1",
        2: "1 to 3",
        3: "3 or more"
    };

    const experience = experienceMap[profile.experience.years] || "some";

    const mode = profile.preferences.mode;
    const teamSize = profile.preferences.teamSize;

    return `
I am a ${role} developer.

My skills include ${skills}.

I have ${experience} years of experience.

I prefer ${mode} hackathons.

I am looking for a team of ${teamSize} members.
`.trim();
}

module.exports = { generateProfileSummary };