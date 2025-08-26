const { SlashCommandBuilder } = require("discord.js");

module.exports = {
	data: new SlashCommandBuilder()
		.setName("slang")
		.setDescription(
			"Explains Gen Z slang like *cooked, rizz, no cap, sus, mid, smh, idk, etc"
		)
		.addStringOption((option) =>
			option
				.setName("word")
				.setDescription("The slang word or acronym")
				.setRequired(true)
		),
	async execute(interaction) {
		const word = interaction.options.getString("word");

		const url = `https://unofficialurbandictionaryapi.com/api/search?term=${encodeURIComponent(
			word
		)}&limit=5`;
		const res = await fetch(url);
		if (!res.ok) {
			await interaction.reply("Something went wrong contacting the slang API.");
			return;
		}

		const json = await res.json();
		if (!json.data || json.data.length === 0) {
			await interaction.reply(`Hmm, no slang found for **${word}**.`);
			return;
		}

		// Pick the first definition (most popular)
		const def = json.data[0];
		await interaction.reply(
			`**${def.word}**: ${def.meaning}\nExample: ${def.example}`
		);
	},
};
