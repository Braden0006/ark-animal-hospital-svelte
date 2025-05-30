import type { RequestEvent } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';
import transporter from '$lib/emailServer.server';
import { SMTP_USERNAME, EMAIL, GOOGLE_SECRET_KEY, GOOGLE_SITE_KEY } from '$env/static/private';

interface EmailMessage {
	from: string;
	to: string;
	subject: string;
	text: string;
	html: string;
}

export function load() {
	return {
		GOOGLE_SITE_KEY
	}
}

export const actions = {
	default: async ({ request }: RequestEvent) => {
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

			const recaptchaResponse = formData.get('g-recaptcha-response');
			
			if (!recaptchaResponse) {
				return fail(400, { message: 'Please complete the reCAPTCHA verification' });
			}

			const verificationURL = 'https://www.google.com/recaptcha/api/siteverify';
			const response = await fetch(verificationURL, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/x-www-form-urlencoded',
				},
				body: new URLSearchParams({
					secret: GOOGLE_SECRET_KEY,
					response: recaptchaResponse.toString()
				})
			});

			const verificationResult = await response.json();

			if (!verificationResult.success) {
				return fail(400, { message: 'reCAPTCHA verification failed' });
			}

			// Build client information section dynamically
			let clientInfo = '<h2>Client Information:</h2>';
			for (const [label, key] of fields) {
				const value = formData.get(key);

				if (value && typeof value === 'string') {
					if (value.length < 15) {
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
			const petFields = [
				['First Pet Name', 'pet_name'],
				['First Pet Age', 'pet_age'],
				['First Pet Species', 'species'],
				['First Pet Breed', 'breed'],
				['First Pet Color', 'pet_color'],
				['Male or Female', 'male-female'],
				['Spayed or Neutered', 'spayed-neutered'],
				['Second Pet Name', 'pet_name2'],
				['Second Pet Age', 'pet_age2'],
				['Second Pet Species', 'species2'],
				['Second Pet Breed', 'breed2'],
				['Second Pet Color', 'pet_color2'],
				['Male or Female', 'male-female2'],
				['Spayed or Neutered', 'spayed-neutered2'],
				['Third Pet Name', 'pet_name3'],
				['Third Pet Age', 'pet_age3'],
				['Third Pet Species', 'species3'],
				['Third Pet Breed', 'breed3'],
				['Third Pet Color', 'pet_color3'],
				['Male or Female', 'male-female3'],
				['Spayed or Neutered', 'spayed-neutered3'],
				['Fourth Pet Name', 'pet_name4'],
				['Fourth Pet Age', 'pet_age4'],
				['Fourth Pet Species', 'species4'],
				['Fourth Pet Breed', 'breed4'],
				['Fourth Pet Color', 'pet_color4'],
				['Male or Female', 'male-female4'],
				['Spayed or Neutered', 'spayed-neutered4']
			];

			for (const [label, key] of petFields) {
				const value = formData.get(key);

				if (typeof value === 'string') {
					if (value.length < 10) {
						petInfo += `<p><strong>${label}:</strong> ${value}</p>`;
					} else {
						return fail(400, { message: 'Pet name, age, species, breed, or color is too long' });
					}
				}
			}

			// Combine email body
			const html = `<h1>You have a new client form!</h1>${clientInfo}${petInfo}`;

			const message: EmailMessage = {
				from: "bradenwhitch@gmail.com",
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
