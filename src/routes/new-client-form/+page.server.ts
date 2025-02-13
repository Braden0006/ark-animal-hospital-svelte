import { fail } from '@sveltejs/kit';
import transporter from '$lib/emailServer.server';
import { SMTP_USERNAME, EMAIL } from '$env/static/private';

interface EmailMessage {
	from: string;
	to: string;
	subject: string;
	text: string;
	html: string;
}

export const actions = {
	default: async ({ request }) => {
		try {
			const formData = await request.formData();
			const fields = [
				['First Name', 'first_name'],
				['Last Name', 'last_name'],
				['Middle Initial', 'middle_initial'],
				['Spouse First Name', 'spouse_first_name'],
				['Spouse Middle Initial', 'spouse_middle_initial'],
				['Spouse Last Name', 'spouse_last_name'],
				['Physical Address', 'physical_address'],
				['City', 'city'],
				['State', 'state'],
				['Zip', 'zip'],
				['Mailing address same as physical?', 'yes-no'],
				['Mailing Address', 'mailing_address-2'],
				['Mailing City', 'city-2'],
				['Mailing State', 'state-2'],
				['Mailing Zip', 'zip-2'],
				['Phone', 'phone'],
				['Cell', 'cell'],
				['Spouse Phone', 'spouse_phone'],
				['Email', 'email'],
				['Employment', 'employment'],
				['Employment Phone', 'phone-2'],
				['Referral', 'referral']
			];

			// Build client information section dynamically
			let clientInfo = '<h2>Client Information:</h2>';
			for (const [label, key] of fields) {
				const value = formData.get(key);
				const valueLength: number = value.length;

				if (value) {
					if (valueLength < 15) {
						clientInfo += `<p><strong>${label}:</strong> ${value}</p>`;
					} else {
						return fail(400, {
							message: `"${label}" input length cannot be more than 15 characters long`
						});
					}
				}
			}

			// Handle pet information
			let petInfo = '<h2>Pet Information:</h2>';
			for (let i = 1; i <= 4; i++) {
				const petName = formData.get(`pet_name${i === 1 ? '' : i}`);
				const petNameLength: number = petName.length;
				const petAgeLength: number = formData.get('pet_age').length;
				const petSpeciesLength: number = formData.get('species').length;
				const petBreedLength: number = formData.get('breed').length;
				const petColor: number = formData.get('pet_color').length;

				if (petName) {
					if (
						petNameLength < 10 &&
						petAgeLength < 10 &&
						petSpeciesLength < 10 &&
						petBreedLength < 10 &&
						petColor < 10
					) {
						petInfo += `
											<p><strong>Pet ${i} Name:</strong> ${petName}</p>
											<p><strong>Age:</strong> ${formData.get(`pet_age${i === 1 ? '' : i}`)}</p>
											<p><strong>Species:</strong> ${formData.get(`species${i === 1 ? '' : i}`)}</p>
											<p><strong>Breed:</strong> ${formData.get(`breed${i === 1 ? '' : i}`)}</p>
											<p><strong>Color:</strong> ${formData.get(`pet_color${i === 1 ? '' : i}`)}</p>
											<p><strong>Gender:</strong> ${formData.get(`male-female${i === 1 ? '' : i}`)}</p>
											<p><strong>Spayed/Neutered:</strong> ${formData.get(`spayed-neutered${i === 1 ? '' : i}`)}</p>
											<br>
										`;
					} else {
						return fail(400, { message: 'Pet input length too long' });
					}
				} else {
					return fail(400, { message: 'You must enter at least one pet ' });
				}
			}

			// Combine email body
			const html = `<h1>You have a new client form!</h1>${clientInfo}${petInfo}`;

			const message: EmailMessage = {
				from: SMTP_USERNAME,
				to: EMAIL,
				subject: 'New Client Form',
				text: 'New Client Form',
				html: html
			};

			const sendEmail = async (message: EmailMessage) => {
				await new Promise((resolve, reject) => {
					transporter.sendMail(message, (err, info) => {
						if (err) {
							console.error(err);
							reject(err);
						} else {
							resolve(info);
						}
					});
				});
			};

			await sendEmail(message);

			return {
				success: 'Form sent, thank you! We will get back to you shortly!'
			};
		} catch (error) {
			console.error(error);
		}
	}
};
